import { useState } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import Modal from "../../ui/modal";
import { Textarea } from "../../ui/textarea";
import { LANGUAGES } from "../../../pages/projects/languages";

export default function ShareProjectModal({ onSubmit, onClose }) {
  const [form, setForm] = useState({ title: "", language: "JavaScript", description: "", tags: "", repoUrl: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try { await onSubmit(form); }
    catch (err) { setError(err.data?.error || err.message || "Couldn't share the project"); setBusy(false); }
  };

  return (
    <Modal title="Share a project" description="Submissions are reviewed before they appear for everyone." onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="text-[13px] font-medium">Title</span><Input required value={form.title} onChange={set("title")} className="mt-1.5" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="text-[13px] font-medium">Language</span>
            <select value={form.language} onChange={set("language")} className="mt-1.5 w-full h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm outline-none focus:border-primary-container focus:ring-4 focus:ring-primary-container/15">
              {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <label className="block"><span className="text-[13px] font-medium">Repository link</span><Input type="url" value={form.repoUrl} onChange={set("repoUrl")} placeholder="https://github.com/…" className="mt-1.5" /></label>
        </div>
        <label className="block"><span className="text-[13px] font-medium">What does it do?</span><Textarea required rows={4} value={form.description} onChange={set("description")} className="mt-1.5" /></label>
        <label className="block"><span className="text-[13px] font-medium">Tags <span className="text-outline font-normal">(comma separated)</span></span><Input value={form.tags} onChange={set("tags")} placeholder="api, auth, mongodb" className="mt-1.5" /></label>
        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" variant="primary" disabled={busy}>{busy ? "Sending…" : "Share"}</Button></div>
      </form>
    </Modal>
  );
}
