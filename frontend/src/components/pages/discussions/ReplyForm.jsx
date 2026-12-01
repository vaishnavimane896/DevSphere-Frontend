import { useState } from "react";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";
import { Button } from "../../ui/button";
import { Textarea } from "../../ui/textarea";
import { Card } from "../../ui/card";
import Avatar from "../../ui/Avatar";
import { useProfile } from "../../../lib/userStore";

/** Reply box. Signed-out visitors see a sign-in prompt instead of a form. */
export default function ReplyForm({ signedIn, onSubmit }) {
  const [profile] = useProfile();
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);

  if (!signedIn) {
    return (
      <Card className="border-dashed p-6 text-center text-sm text-on-surface-variant">
        <Link to="/login" className="font-bold text-primary hover:underline">Sign in</Link> to join the discussion.
      </Card>
    );
  }

  const submit = async (event) => {
    event.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    try {
      await onSubmit(body.trim());
      setBody("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="p-4 sm:p-5">
      <form onSubmit={submit} className="flex gap-3">
        <Avatar name={profile.name || ""} src={profile.avatar} size="md" className="hidden sm:flex" />
        <div className="min-w-0 flex-1 space-y-3">
          <Textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Share your answer or ask a follow-up…" aria-label="Write a reply" />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-outline">Tip: wrap code in ``` fences</span>
            <Button type="submit" size="sm" disabled={busy || !body.trim()}><Send className="h-4 w-4" />{busy ? "Posting…" : "Post reply"}</Button>
          </div>
        </div>
      </form>
    </Card>
  );
}
