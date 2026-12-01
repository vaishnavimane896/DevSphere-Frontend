import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiEdit2, FiEye, FiInbox, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from "../ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Hint } from "../ui/tooltip";
import { cn } from "../../utils/cn";

// The one stat card is shared with the member side.
// eslint-disable-next-line react-refresh/only-export-components
export { default as StatCard } from "../ui/stat-card";

/* ---------- Page title row ---------- */
export function PageHeader({ title, subtitle, action, icon: Icon }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {Icon && <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-on-primary shadow-glow"><Icon className="h-5 w-5" /></span>}
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.75rem]">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</p>}
        </div>
      </div>
      {action}
    </motion.div>
  );
}

export function AddButton({ children, onClick, icon: Icon = FiPlus }) {
  return <Button onClick={onClick} className="h-11 px-5"><Icon className="h-4 w-4" /> {children}</Button>;
}

const GRID = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };
export function StatGrid({ children, cols = 4 }) {
  return <div className={cn("grid grid-cols-2 gap-4", GRID[cols] ?? GRID[4])}>{children}</div>;
}

/* ---------- Status / category pills ---------- */
const STATUS_VARIANT = {
  Published: "success", Active: "success", Resolved: "success", Approved: "success", Featured: "success", Visible: "success", Yes: "success",
  Draft: "warning", Pending: "warning", Inactive: "muted", Archived: "muted", Hidden: "muted", No: "muted",
  Reported: "critical", Rejected: "critical", Banned: "critical",
  Easy: "success", Medium: "warning", Hard: "critical",
};

export function StatusBadge({ value }) {
  return <Badge variant={STATUS_VARIANT[value] ?? "neutral"}>{value}</Badge>;
}

/* ---------- Search box ---------- */
export function SearchBox({ value, onChange, placeholder = "Search...", className }) {
  return (
    <div className={cn("relative", className)}>
      <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="h-10 rounded-full pl-10" />
    </div>
  );
}

/* ---------- Pill tabs (All / Published / Draft ...) ---------- */
export function FilterTabs({ tabs, value, onChange }) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList>{tabs.map((t) => <TabsTrigger key={t} value={t}>{t}</TabsTrigger>)}</TabsList>
    </Tabs>
  );
}

export function SelectBox({ value, onChange, options, label }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="h-10 w-auto min-w-[10.5rem] rounded-full"><SelectValue /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  );
}

/* ---------- Row action icons ---------- */
export function RowActions({ onView, onEdit, onDelete }) {
  const base = "grid h-9 w-9 place-items-center rounded-xl transition-all hover:scale-110";
  return (
    <div className="flex items-center justify-end gap-0.5">
      {onView && <Hint label="View"><button type="button" aria-label="View" onClick={onView} className={cn(base, "text-on-surface-variant hover:bg-primary-fixed hover:text-primary")}><FiEye className="h-4 w-4" /></button></Hint>}
      {onEdit && <Hint label="Edit"><button type="button" aria-label="Edit" onClick={onEdit} className={cn(base, "text-primary hover:bg-primary-fixed")}><FiEdit2 className="h-4 w-4" /></button></Hint>}
      {onDelete && <Hint label="Delete"><button type="button" aria-label="Delete" onClick={onDelete} className={cn(base, "text-critical hover:bg-critical-container")}><FiTrash2 className="h-4 w-4" /></button></Hint>}
    </div>
  );
}

/* ---------- Data table ----------
   columns: [{ key, label, render?(row, index), align?, className? }] */
export function DataTable({ columns, rows, rowKey = "id", empty = "Nothing here yet." }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((c) => <TableHead key={c.key} className={cn(c.align === "right" && "text-right")}>{c.label}</TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, i) => (
          <TableRow key={row[rowKey]} className="animate-in fade-in slide-in-from-bottom-1 fill-mode-both" style={{ animationDelay: `${Math.min(i, 12) * 28}ms` }}>
            {columns.map((c) => (
              <TableCell key={c.key} className={cn(c.align === "right" && "text-right", c.className)}>{c.render ? c.render(row, i) : row[c.key]}</TableCell>
            ))}
          </TableRow>
        ))}
        {rows.length === 0 && (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={columns.length} className="py-16">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-fixed text-primary"><FiInbox className="h-5 w-5" /></span>
                <p className="text-sm text-on-surface-variant">{empty}</p>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}

/* ---------- Dialog shell ---------- */
const WIDTH = { "max-w-md": "max-w-md", "max-w-lg": "max-w-lg", "max-w-2xl": "max-w-2xl", "max-w-3xl": "max-w-3xl", "max-w-4xl": "max-w-4xl" };
export function Modal({ open, title, description, onClose, children, footer, width = "max-w-lg" }) {
  return (
    <Dialog open={Boolean(open)} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className={WIDTH[width] ?? width}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : <DialogDescription className="sr-only">{title}</DialogDescription>}
        </DialogHeader>
        <DialogBody>{children}</DialogBody>
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Add / edit form ----------
   fields: [{ name, label, type?: "text"|"number"|"select"|"textarea"|"date"|"datetime-local", options?, placeholder?, required?, full?, rows? }] */
export function FormModal({ open, title, description, fields, initial, onSubmit, onClose, submitLabel = "Save" }) {
  const [values, setValues] = useState({});
  useEffect(() => {
    if (!open) return;
    const base = {};
    fields.forEach((f) => {
      const raw = initial?.[f.name];
      if (f.type === "datetime-local" && raw) {
        // <input type="datetime-local"> needs local "YYYY-MM-DDTHH:mm", not an ISO string with a zone.
        const d = new Date(raw);
        base[f.name] = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      } else if (raw !== undefined && raw !== null) {
        base[f.name] = f.name === "progress" && typeof raw === "object" ? raw.percent : Array.isArray(raw) ? (f.name === "openPositions" ? JSON.stringify(raw, null, 2) : raw.join(", ")) : typeof raw === "object" ? JSON.stringify(raw, null, 2) : raw;
      } else base[f.name] = f.type === "select" ? f.options[0] : "";
    });
    // Form state must reset when a different record is opened.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(base);
  }, [open, initial, fields]);

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }));
  // Send datetime fields to the API as real ISO timestamps.
  const prepared = () => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, fields.find((f) => f.name === k)?.type === "datetime-local" && v ? new Date(v).toISOString() : v]));
  const valid = fields.filter((f) => f.required !== false).every((f) => String(values[f.name] ?? "").trim() !== "");

  return (
    <Dialog open={Boolean(open)} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description ?? "Fields marked with * are required."}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <form id="admin-form" onSubmit={(e) => { e.preventDefault(); if (valid) onSubmit(prepared()); }} className="grid gap-x-5 gap-y-5 md:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={cn("space-y-2", f.full && "md:col-span-2")}>
                <Label htmlFor={`f-${f.name}`}>{f.label}{f.required !== false && <span className="ml-0.5 text-critical">*</span>}</Label>
                {f.type === "select" ? (
                  <Select value={String(values[f.name] ?? "")} onValueChange={(v) => set(f.name, v)}>
                    <SelectTrigger id={`f-${f.name}`}><SelectValue /></SelectTrigger>
                    <SelectContent>{f.options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                  </Select>
                ) : f.type === "textarea" ? (
                  <Textarea id={`f-${f.name}`} rows={f.rows ?? 4} placeholder={f.placeholder} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} className={cn(/code|test|example|json/i.test(f.name) && "font-code text-[13px]")} />
                ) : (
                  <Input id={`f-${f.name}`} type={f.type ?? "text"} placeholder={f.placeholder} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />
                )}
              </div>
            ))}
          </form>
        </DialogBody>
        <DialogFooter>
          <Button type="button" variant="surface" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="admin-form" disabled={!valid}>{submitLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ConfirmModal({ open, title = "Delete item?", message, onConfirm, onClose }) {
  return (
    <AlertDialog open={Boolean(open)} onOpenChange={(next) => !next && onClose()}>
      <AlertDialogContent>
        <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-critical-container text-critical"><FiTrash2 className="h-5 w-5" /></span>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{message ?? "This action cannot be undone."}</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction destructive onClick={onConfirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ---------- Tiny toast hook ---------- */
// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  return [toast, (message, tone = "success") => setToast({ message, tone })];
}
