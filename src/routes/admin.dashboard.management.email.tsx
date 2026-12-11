import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Mail, MailCheck, MailX, Pencil, Send } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, InlineSpinner, KpiCard, Modal, Panel, Select, StatusBadge, TextField } from "@/components/dashboard/kit";
import { AdminTable, type Column } from "@/components/admin/AdminTable";
import { exportRows } from "@/lib/export-rows";
import { getEmailTemplate, listEmailLogs, listEmailTemplates, saveEmailTemplate, sendTestEmail, type EmailLog, type EmailTemplate } from "@/lib/panel-api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/dashboard/management/email")({
  component: Page,
  head: () => dashboardHead("Email — CrosX Admin", "Transactional email templates and delivery log for the CrosX platform."),
});

type EmailRow = { id: string; template: string; subject: string; recipient: string; status: string; detail: string; sentAt: string };
const columns: Column<EmailRow>[] = [
  { key: "id", label: "Email ID", className: "font-mono text-[12.5px] whitespace-nowrap", render: (row) => row.id },
  { key: "template", label: "Template", className: "whitespace-nowrap font-semibold", render: (row) => row.template },
  { key: "subject", label: "Subject", render: (row) => row.subject },
  { key: "recipient", label: "Recipient", className: "whitespace-nowrap text-muted-foreground", render: (row) => row.recipient },
  { key: "status", label: "Status", render: (row) => <StatusBadge tone={row.status === "accepted" ? "success" : row.status === "failed" ? "danger" : "warn"} dot>{row.status}</StatusBadge> },
  { key: "detail", label: "Result", render: (row) => row.detail },
  { key: "sentAt", label: "Created At", className: "whitespace-nowrap tabular-nums text-muted-foreground", render: (row) => row.sentAt },
];
const dateLabel = (value: string) => { const date = new Date(value); return Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "—"; };
const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label="Toggle template active" onClick={onToggle} className={cn("relative h-6 w-11 shrink-0 rounded-full border", on ? "border-brand/60 bg-brand/70" : "border-hairline bg-surface-2")}><span aria-hidden="true" className={cn("absolute top-0.5 size-4.5 rounded-full bg-background transition-[left] duration-300", on ? "left-[1.55rem]" : "left-0.5")} /></button>;
}

function Page() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<EmailTemplate | null>(null);
  const [testOpen, setTestOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [test, setTest] = useState({ template_key: "", to: "", variables: "" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [templateRows, logRows] = await Promise.all([listEmailTemplates(), listEmailLogs()]);
      setTemplates(templateRows); setLogs(logRows); setError("");
      setTest((current) => ({ ...current, template_key: current.template_key || templateRows[0]?.key || "" }));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load email management."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function openEdit(key: string) {
    setBusy(true);
    try { setEditing(await getEmailTemplate(key)); }
    catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not load the template."); }
    finally { setBusy(false); }
  }
  async function save() {
    if (!editing || busy) return;
    if (!editing.name.trim() || !editing.subject.trim() || !editing.html.trim()) { toast.error("Name, subject and HTML are required."); return; }
    setBusy(true);
    try {
      const saved = await saveEmailTemplate(editing.key, { name: editing.name.trim(), audience: editing.audience, subject: editing.subject.trim(), html: editing.html, text_body: editing.text_body, is_active: editing.is_active });
      setTemplates((rows) => rows.map((row) => row.key === saved.key ? saved : row));
      setEditing(null); toast.success("Email template saved.");
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not save the template."); }
    finally { setBusy(false); }
  }
  async function sendTest() {
    if (busy) return;
    const variables: Record<string, string> = {};
    for (const line of test.variables.split("\n").map((item) => item.trim()).filter(Boolean)) {
      const separator = line.indexOf("=");
      if (separator < 1 || !/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(line.slice(0, separator).trim())) { toast.error("Variables must use one key=value per line."); return; }
      variables[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    }
    setBusy(true);
    try {
      const result = await sendTestEmail({ template_key: test.template_key, to: test.to.trim(), variables });
      toast.success(`Test email ${result.status}.`); setTestOpen(false); await load();
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not send the test email."); }
    finally { setBusy(false); }
  }

  const rows: EmailRow[] = logs.map((log) => ({ id: log.id, template: log.template_key, subject: log.subject, recipient: log.recipient, status: log.status, detail: log.error || log.message_id || "—", sentAt: dateLabel(log.created_at) }));
  const accepted = logs.filter((log) => log.status === "accepted").length;
  const failed = logs.filter((log) => log.status === "failed").length;

  return <>
    <PageHeader eyebrow="Management" title="Email" description="Edit live transactional templates, send verified tests and inspect backend delivery logs." action={<ActionButton variant="solid" icon={Send} disabled={loading || !templates.length} onClick={() => setTestOpen(true)}>Send Test Email</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label="Loaded Logs" value={logs.length} icon={Mail} support="Latest 200" delay={0} />
        <KpiCard label="Accepted" value={accepted} icon={MailCheck} support="Accepted by SMTP" delay={0.05} />
        <KpiCard label="Failed" value={failed} icon={MailX} trendTone="neutral" support="SMTP failures" delay={0.1} />
        <KpiCard label="Queued" value={logs.length - accepted - failed} icon={Send} trendTone="neutral" support="Awaiting delivery" delay={0.15} />
      </div>
      {error ? <Panel title="Email API unavailable"><div className="grid gap-3"><p role="alert" className="text-sm text-destructive">{error}</p><ActionButton className="w-fit" onClick={() => void load()}>Retry</ActionButton></div></Panel> : null}
      <Panel title="Templates" description="Live backend templates. Test variables use {{variable_name}} placeholders." action={<ActionButton icon={Mail} disabled={!logs.length} onClick={() => exportRows("Email logs", "crosx-email-logs", logs)}>Export Logs</ActionButton>}>
        {loading ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Loading templates…</p> : <ul className="grid gap-3 lg:grid-cols-2">{templates.map((template) => <li key={template.key} className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
          <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate font-display text-[15px] font-bold">{template.name}</p><p className="mt-0.5 font-mono text-xs text-brand">{template.key}</p><p className="mt-1 text-xs text-muted-foreground">{title(template.audience)} · updated {dateLabel(template.updated_at)}</p></div><ActionButton variant="subtle" icon={Pencil} disabled={busy} onClick={() => void openEdit(template.key)}>Edit</ActionButton></div>
          <p className="mt-3 text-sm font-semibold">{template.subject}</p><div className="mt-3"><StatusBadge tone={template.is_active ? "success" : "neutral"} dot>{template.is_active ? "Active" : "Disabled"}</StatusBadge></div>
        </li>)}</ul>}
      </Panel>
      <AdminTable title="Delivery Log" description="Real SMTP results recorded by the CrosX backend." rows={rows} columns={columns} rowKey={(row) => row.id} minWidth="88rem" label="emails" emptyIcon={Mail} searchPlaceholder="Email ID, template, recipient..." search={(row, term) => `${row.id} ${row.template} ${row.recipient} ${row.subject}`.toLowerCase().includes(term)} filters={[{ key: "status", options: ["All Status", "accepted", "failed", "queued"], match: (row, value) => row.status === value }]} />
    </div>

    <Modal open={editing !== null} onClose={() => setEditing(null)} title={`Edit ${editing?.name ?? "template"}`} description={editing?.key} footer={<><ActionButton onClick={() => setEditing(null)}>Cancel</ActionButton><ActionButton variant="solid" disabled={busy} onClick={() => void save()}>{busy ? <InlineSpinner /> : null}Save Template</ActionButton></>}>
      {editing ? <div className="grid gap-4"><TextField label="Name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} /><label className="grid gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Audience</span><Select aria-label="Template audience" value={editing.audience} onChange={(event) => setEditing({ ...editing, audience: event.target.value as EmailTemplate["audience"] })}>{["publisher", "advertiser", "admin", "all"].map((value) => <option key={value} value={value}>{title(value)}</option>)}</Select></label><TextField label="Subject" value={editing.subject} onChange={(event) => setEditing({ ...editing, subject: event.target.value })} /><label className="grid gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">HTML</span><textarea rows={8} value={editing.html} onChange={(event) => setEditing({ ...editing, html: event.target.value })} className="w-full resize-y rounded-xl border border-input bg-surface-2/50 p-3 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft" /></label><label className="grid gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Plain text</span><textarea rows={4} value={editing.text_body} onChange={(event) => setEditing({ ...editing, text_body: event.target.value })} className="w-full resize-y rounded-xl border border-input bg-surface-2/50 p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft" /></label><div className="flex items-center justify-between"><StatusBadge tone={editing.is_active ? "success" : "neutral"}>{editing.is_active ? "Active" : "Disabled"}</StatusBadge><Toggle on={editing.is_active} onToggle={() => setEditing({ ...editing, is_active: !editing.is_active })} /></div></div> : null}
    </Modal>

    <Modal open={testOpen} onClose={() => setTestOpen(false)} title="Send Test Email" description="Uses the backend SMTP configuration and records a real delivery log." footer={<><ActionButton onClick={() => setTestOpen(false)}>Cancel</ActionButton><ActionButton variant="solid" icon={Send} disabled={busy || !test.template_key} onClick={() => void sendTest()}>{busy ? <InlineSpinner /> : null}Send Test</ActionButton></>}>
      <div className="grid gap-4"><label className="grid gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Template</span><Select aria-label="Test template" value={test.template_key} onChange={(event) => setTest({ ...test, template_key: event.target.value })}>{templates.map((template) => <option key={template.key} value={template.key}>{template.name}</option>)}</Select></label><TextField label="Recipient" type="email" required value={test.to} onChange={(event) => setTest({ ...test, to: event.target.value })} /><label className="grid gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Variables — one key=value per line</span><textarea rows={4} value={test.variables} onChange={(event) => setTest({ ...test, variables: event.target.value })} placeholder="name=Amal" className="w-full rounded-xl border border-input bg-surface-2/50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft" /></label></div>
    </Modal>
  </>;
}
