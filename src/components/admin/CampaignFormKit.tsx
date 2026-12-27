import { Plus, Trash2 } from "lucide-react";
import { ActionButton } from "@/components/dashboard/kit";
import { cn } from "@/lib/utils";
import { CROSX_PARAMETERS } from "@/lib/crosx-parameters";

/** Small premium toggle matching the CrosX panel language. */
export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-2/40 px-3 py-2.5 text-left transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
    >
      <span className="text-[12px] font-semibold text-foreground">{label}</span>
      <span
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300",
          checked ? "bg-brand" : "bg-surface-2 ring-1 ring-inset ring-hairline",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-white transition-[left] duration-300",
            checked ? "left-[18px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}

/** Editable list of rule/bullet lines used by every terms section. */
export function ListEditor({
  label,
  hint,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  hint?: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  const update = (i: number, value: string) =>
    onChange(items.map((it, idx) => (idx === i ? value : it)));

  return (
    <section className="rounded-2xl border border-hairline bg-surface-2/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h4 className="text-xs font-black uppercase tracking-[0.14em] text-brand">{label}</h4>
          {hint && <p className="mt-1 text-[12px] text-muted-foreground">{hint}</p>}
        </div>
        <ActionButton
          icon={Plus}
          onClick={() => onChange([...items, ""])}
          className="h-8 px-2.5 text-[12px]"
        >
          Add Line
        </ActionButton>
      </div>

      <ul className="mt-3 grid gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="size-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            <input
              value={item}
              placeholder={placeholder}
              onChange={(e) => update(i, e.target.value)}
              aria-label={`${label} line ${i + 1}`}
              className="h-10 w-full rounded-xl border border-input bg-surface/60 px-3 text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
            />
            <button
              type="button"
              onClick={() => { if (window.confirm(`Remove ${label} line ${i + 1}?`)) onChange(items.filter((_, idx) => idx !== i)); }}
              aria-label={`Remove ${label} line ${i + 1}`}
              className="grid size-9 shrink-0 place-items-center rounded-xl border border-hairline bg-surface-2/50 text-muted-foreground transition-colors duration-300 hover:border-red-500/50 hover:text-red-500"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-[12.5px] text-muted-foreground">
            No lines yet — publishers will not see this section.
          </li>
        )}
      </ul>
    </section>
  );
}

/** Comma-separated chip input for tags such as traffic sources and parameters. */
export function TagsField({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
      <input
        value={values.join(", ")}
        placeholder={placeholder}
        onChange={(e) =>
          onChange(
            e.target.value
              .split(",")
              .map((v) => v.trim())
              .filter(Boolean),
          )
        }
        className="h-11 w-full rounded-xl border border-input bg-surface-2/50 px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
      />
      <span className="text-[11px] text-muted-foreground">Separate values with commas.</span>
    </label>
  );
}

/** Ordered arrays map advertiser names to CrosX macros by position. */
export function ParameterEditor({ label, values, onChange }: {
  label: string; values: string[]; onChange: (values: string[]) => void;
}) {
  const advertiser = label === "Advertiser Parameters";
  return <section className="grid gap-3 rounded-2xl border border-hairline bg-surface-2/30 p-4">
    <div className="flex items-center justify-between gap-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-brand">{label}</h4>
      <ActionButton icon={Plus} onClick={() => onChange([...values, ""])}>Add Parameter</ActionButton>
    </div>
    <p className="text-xs text-muted-foreground">{advertiser ? "Enter advertiser parameter names only, such as cid or affid." : "Use {c} for the CrosX click ID, {x} for Sub ID and {x1}–{x10} for Sub1–Sub10. Publishers can pass their own click ID, UPI or referral values in any sub field. Choose only the values the advertiser needs."} Each row matches the same numbered row in the other section.</p>
    {!advertiser && <div className="flex flex-wrap gap-2">
      {CROSX_PARAMETERS.map((item) => <button key={item.macro} type="button" disabled={values.includes(item.macro)} onClick={() => onChange([...values, item.macro])} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1.5 text-xs text-muted-foreground transition-[border-color,color] duration-300 hover:border-brand/50 hover:text-foreground disabled:opacity-45">
        <Plus className="size-3" aria-hidden="true" /><span className="font-mono font-semibold text-brand">{item.macro}</span>{item.label}
      </button>)}
    </div>}
    {values.map((entry, index) => <div key={index} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
      <span className="text-xs text-muted-foreground">{index + 1}</span>
      <input aria-label={`${label} ${index + 1}`} placeholder={advertiser ? "cid" : "{c}"} value={entry} onChange={(e) => onChange(values.map((value, i) => i === index ? e.target.value : value))} className="min-w-0 rounded-xl border border-input bg-surface p-3 text-sm" />
      <button type="button" aria-label={`Remove ${label} parameter ${index + 1}`} onClick={() => { if (window.confirm(`Remove ${label} parameter ${index + 1}? Also remove its matching row in the other section.`)) onChange(values.filter((_, i) => i !== index)); }} className="grid size-10 place-items-center rounded-xl border border-hairline text-muted-foreground"><Trash2 className="size-4" /></button>
    </div>)}
  </section>;
}
