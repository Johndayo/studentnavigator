import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const Body = z.object({
  universityId: z.string().min(1).max(100),
  universityName: z.string().min(1).max(200),
  template: z.object({
    id: z.string().min(1).max(100),
    title: z.string().min(1).max(200),
    icon: z.string().max(50),
    category: z.string().max(50),
    deadline: z.string().max(300).optional(),
    steps: z.array(z.any()).max(30),
  }),
  sortOrder: z.number().int().min(0).max(1000),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const auth = req.headers.get("Authorization");
    if (!auth?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
    const url = Deno.env.get("SUPABASE_URL")!;
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: auth } },
    });
    const { data: claims, error: cErr } = await userClient.auth.getClaims(auth.replace("Bearer ", ""));
    if (cErr || !claims?.claims?.sub) return json({ error: "Unauthorized" }, 401);
    const uid = claims.claims.sub as string;

    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: roles } = await admin.from("user_roles").select("role").eq("user_id", uid);
    if (!roles?.some((r) => r.role === "admin" || r.role === "moderator")) return json({ error: "Forbidden" }, 403);

    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const { universityId, universityName, template, sortOrder } = parsed.data;

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${Deno.env.get("LOVABLE_API_KEY")}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content:
              "You write practical step-by-step guides for fresh students at Nigerian higher institutions. Adapt the given template to the named institution using what you know about it (office names, portals, typical locations). If unsure of a specific detail, keep it general rather than inventing room numbers or fees. Keep 3-7 steps.",
          },
          {
            role: "user",
            content: `Institution: ${universityName}\nTask: ${template.title}\nTemplate steps (from another school):\n${JSON.stringify(template.steps)}`,
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "save_guide",
              parameters: {
                type: "object",
                properties: {
                  deadline: { type: "string" },
                  steps: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        title: { type: "string" },
                        description: { type: "string" },
                        location: { type: "string" },
                        documents: { type: "array", items: { type: "string" } },
                        tips: { type: "array", items: { type: "string" } },
                      },
                      required: ["title", "description"],
                    },
                  },
                },
                required: ["steps"],
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "save_guide" } },
      }),
    });
    if (aiRes.status === 429) return json({ error: "Too many requests, try again shortly." }, 429);
    if (aiRes.status === 402) return json({ error: "AI credits used up. Add credits in workspace settings." }, 402);
    if (!aiRes.ok) return json({ error: "AI request failed" }, 500);
    const ai = await aiRes.json();
    const args = JSON.parse(ai.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments ?? "{}");
    const steps = (args.steps ?? []).slice(0, 10).map((s: any, i: number) => ({ ...s, id: i + 1 }));
    if (!steps.length) return json({ error: "AI returned no steps" }, 500);

    const { data, error } = await admin
      .from("institution_guides")
      .upsert(
        {
          university: universityId,
          process_id: template.id,
          title: template.title,
          icon: template.icon,
          category: template.category,
          deadline: args.deadline || template.deadline || null,
          steps,
          sort_order: sortOrder,
          status: "draft",
          source: "ai",
          updated_by: uid,
        },
        { onConflict: "university,process_id" },
      )
      .select()
      .single();
    if (error) return json({ error: error.message }, 500);
    return json({ guide: data });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
