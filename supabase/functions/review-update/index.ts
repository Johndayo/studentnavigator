import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const Body = z.object({ updateId: z.string().uuid() });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    recommendation: { type: "string", enum: ["approve", "reject", "needs_review"] },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    related_task: { type: ["string", "null"] },
    reason: { type: "string" },
    conflicts: { type: "array", items: { type: "string" } },
  },
  required: ["recommendation", "confidence", "related_task", "reason", "conflicts"],
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const auth = req.headers.get("Authorization");
    if (!auth?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
    const url = Deno.env.get("SUPABASE_URL")!;
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
    const { data: claims, error: cErr } = await userClient.auth.getClaims(auth.replace("Bearer ", ""));
    if (cErr || !claims?.claims?.sub) return json({ error: "Unauthorized" }, 401);
    const uid = claims.claims.sub as string;

    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: roles } = await admin.from("user_roles").select("role").eq("user_id", uid);
    if (!roles?.some((r) => r.role === "admin" || r.role === "moderator")) return json({ error: "Forbidden" }, 403);

    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);

    const { data: upd } = await admin.from("crowd_updates").select("*").eq("id", parsed.data.updateId).maybeSingle();
    if (!upd) return json({ error: "Update not found" }, 404);
    const { data: guides } = await admin
      .from("institution_guides")
      .select("process_id, title, deadline, steps")
      .eq("university", upd.university)
      .eq("status", "published");

    const guideText = guides?.length
      ? JSON.stringify(guides).slice(0, 60000)
      : "(No published guides for this school yet — students see generic default guides.)";

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      signal: req.signal,
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": Deno.env.get("LOVABLE_API_KEY")!,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        stream: true,
        store: false,
        reasoning: { effort: "low" },
        instructions:
          "You help moderators of a Nigerian university student guide app decide whether to publish a student-submitted update. Compare the update against the school's published guides. Recommend 'approve' if it is plausible, specific, useful and not spam/abusive; 'reject' if it is spam, vague, abusive, irrelevant, or clearly wrong; 'needs_review' if it contradicts the published guide in a way that could be a real change (e.g. office moved) and a human should verify. List concrete conflicts with the published guide. Name the related task title or null. Keep reason to 1-3 sentences.",
        input: `School: ${upd.university}\nFaculty: ${upd.faculty ?? "-"}\nDepartment: ${upd.department ?? "-"}\n\nStudent update title: ${upd.title}\nStudent update details: ${upd.content}\n\nPublished guides:\n${guideText}`,
        text: { format: { type: "json_schema", name: "review", strict: true, schema } },
      }),
    });
    if (!aiRes.ok) {
      const msg = await aiRes.text();
      if (aiRes.status === 429) return json({ error: "Too many requests, try again shortly." }, 429);
      if (aiRes.status === 402) return json({ error: "AI credits used up. Add credits in workspace settings." }, 402);
      return json({ error: `AI request failed: ${msg.slice(0, 300)}` }, aiRes.status === 403 ? 403 : 500);
    }

    // Consume the SSE stream and collect output text
    const reader = aiRes.body!.getReader();
    const dec = new TextDecoder();
    let buf = "", out = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const parts = buf.split("\n");
      buf = parts.pop() ?? "";
      for (const line of parts) {
        if (!line.startsWith("data:")) continue;
        const d = line.slice(5).trim();
        if (!d || d === "[DONE]") continue;
        try {
          const ev = JSON.parse(d);
          if (ev.type === "response.output_text.delta") out += ev.delta;
          if (ev.type === "response.failed" || ev.type === "error") return json({ error: "AI could not review this update" }, 500);
        } catch { /* ignore partial */ }
      }
    }
    if (!out.trim()) return json({ error: "AI returned no answer" }, 500);
    return json({ review: JSON.parse(out) });
  } catch (e) {
    if (req.signal.aborted) return new Response(null, { status: 499, headers: corsHeaders });
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
