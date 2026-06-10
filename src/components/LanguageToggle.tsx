import { useLangStore } from "@/lib/i18n";

interface LanguageToggleProps {
  className?: string;
  tone?: "light" | "dark";
}

export function LanguageToggle({ className, tone = "light" }: LanguageToggleProps) {
  const { lang, setLang } = useLangStore();

  const base =
    "px-2 py-0.5 text-xs font-bold uppercase tracking-wide rounded transition-colors";
  const activeCls = "bg-primary text-primary-foreground";
  const idleCls =
    tone === "dark"
      ? "text-surface-muted hover:text-surface-foreground"
      : "text-muted-foreground hover:text-foreground";

  return (
    <div
      className={
        "inline-flex items-center gap-0.5 rounded-md border p-0.5 " +
        (tone === "dark" ? "border-white/15 " : "border-border ") +
        (className ?? "")
      }
    >
      <button onClick={() => setLang("ar")} className={`${base} ${lang === "ar" ? activeCls : idleCls}`}>
        ع
      </button>
      <button onClick={() => setLang("en")} className={`${base} ${lang === "en" ? activeCls : idleCls}`}>
        EN
      </button>
    </div>
  );
}
