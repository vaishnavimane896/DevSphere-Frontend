import { useState } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import Modal from "../../ui/modal";
import { Badge } from "../../ui/badge";

const parseTags = (text) => text.split(",").map((t) => t.trim()).filter(Boolean);

/** Create (no `initial`) or edit (with `initial`) a discussion. `onSubmit` may throw; the message is shown inline. */
export default function ComposeModal({ initial, onSubmit, onClose }) {
  const editing = Boolean(initial);
  const [title, setTitle] = useState(initial?.title || "");
  const [body, setBody] = useState(initial?.body || "");
  const [tags, setTags] = useState((initial?.tags || []).join(", "));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit({ title, body, tags: parseTags(tags) });
    } catch (err) {
      setError(err.data?.error || err.message || "Something went wrong");
      setBusy(false);
    }
  };

  return (
    <Modal title={editing ? "Edit discussion" : "Start a discussion"} description="Clear titles and details get better answers." onClose={onClose}>
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between"><Label htmlFor="d-title">Title</Label><span className="text-[11px] tabular-nums text-outline">{title.length}/180</span></div>
          <Input id="d-title" required maxLength={180} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What are you stuck on?" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="d-body">Details</Label>
          <Textarea id="d-body" required rows={8} value={body} onChange={(e) => setBody(e.target.value)} placeholder={"What did you try, and what happened?\nWrap code in ``` fences."} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="d-tags">Tags <span className="font-normal text-outline">(optional, comma separated)</span></Label>
          <Input id="d-tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="react, forms, hooks" />
          {parseTags(tags).length > 0 && <div className="flex flex-wrap gap-1.5 pt-1">{parseTags(tags).map((t) => <Badge key={t} variant="code">#{t}</Badge>)}</div>}
        </div>
        {error && <p role="alert" className="rounded-xl bg-error-container px-4 py-3 text-sm font-medium text-on-error-container">{error}</p>}
        <div className="flex justify-end gap-2 pt-1">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Publish"}</Button>
        </div>
      </form>
    </Modal>
  );
}
