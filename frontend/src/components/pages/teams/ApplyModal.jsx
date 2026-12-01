import { useState } from "react";
import { Button } from "../../ui/button";
import Modal from "../../ui/modal";
import { Textarea } from "../../ui/textarea";

/** Apply for one role. */
export default function ApplyModal({ role, onSubmit, onClose }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try { await onSubmit(message); }
    catch (err) { setError(err.data?.error || err.message || "Couldn't send your application"); setBusy(false); }
  };

  return (
    <Modal title={`Apply as ${role}`} onClose={onClose} className="max-w-lg">
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="text-[13px] font-medium">Why would you be a good fit? <span className="text-outline font-normal">(optional)</span></span>
          <Textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share what you've built or what you want to learn." className="mt-1.5" />
        </label>
        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" variant="primary" disabled={busy}>{busy ? "Sending…" : "Send application"}</Button></div>
      </form>
    </Modal>
  );
}
