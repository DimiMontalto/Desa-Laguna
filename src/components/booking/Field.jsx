import { Label } from "@/components/ui/label";

export function Field({ label, htmlFor, error, children, className = "" }) {
  return (
    <div className={className}>
      <Label
        htmlFor={htmlFor}
        className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </Label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-[11.5px] text-destructive">{error}</p>}
    </div>
  );
}

export const inputClass =
  "h-11 w-full rounded-[3px] border border-input bg-background px-3 text-[14px] text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground";