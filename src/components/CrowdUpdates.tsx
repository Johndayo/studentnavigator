import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/components/ui/sonner";
import { motion } from "framer-motion";
import { MessageSquarePlus, Send, Clock, CheckCircle } from "lucide-react";

interface CrowdUpdate {
  id: string;
  title: string;
  content: string;
  status: string;
  created_at: string;
}

interface CrowdUpdatesProps {
  university: string;
  faculty?: string;
  department?: string;
}

const CrowdUpdates = ({ university, faculty, department }: CrowdUpdatesProps) => {
  const { user } = useAuth();
  const [updates, setUpdates] = useState<CrowdUpdate[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchUpdates = async () => {
      const { data } = await supabase
        .from("crowd_updates")
        .select("id, title, content, status, created_at")
        .eq("university", university)
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(20);
      setUpdates(data || []);
    };
    fetchUpdates();
  }, [university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !title.trim() || !content.trim()) return;
    setSubmitting(true);
    try {
      const { error } = await supabase.from("crowd_updates").insert({
        user_id: user.id,
        university,
        faculty: faculty || null,
        department: department || null,
        title: title.trim(),
        content: content.trim(),
      });
      if (error) throw error;
      toast.success("Update submitted! It will appear after admin approval.");
      setTitle("");
      setContent("");
      setShowForm(false);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold text-lg text-foreground">Community Updates</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <MessageSquarePlus className="w-4 h-4" />
          Submit Update
        </button>
      </div>

      {showForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-xl p-4 space-y-3"
        >
          <input
            type="text"
            placeholder="e.g. Faculty clearance moved to Room 205"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            required
            maxLength={200}
          />
          <textarea
            placeholder="Add more details..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            rows={3}
            required
            maxLength={1000}
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 gradient-hero text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? "Submitting..." : "Submit"}
            </button>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" /> Requires admin approval
            </p>
          </div>
        </motion.form>
      )}

      {updates.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">No community updates yet.</p>
      ) : (
        updates.map((update) => (
          <div key={update.id} className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-sm text-foreground">{update.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{update.content}</p>
                <p className="text-[10px] text-muted-foreground mt-2">
                  {new Date(update.created_at).toLocaleDateString("en-NG", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CrowdUpdates;
