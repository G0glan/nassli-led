import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FileText, Minus, Plus, Trash2, ArrowRight, Send } from "lucide-react";
import { toast } from "sonner";
import { useQuoteStore } from "@/stores/quoteStore";
import { useT } from "@/lib/i18n";

interface QuoteDrawerProps {
  tone?: "light" | "dark";
}

export function QuoteDrawer({ tone = "light" }: QuoteDrawerProps) {
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"list" | "form">("list");
  const [submitting, setSubmitting] = useState(false);
  const { items, updateQuantity, removeItem, clear } = useQuoteStore();
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // No payment flow for B2B — collect the request and confirm.
    setTimeout(() => {
      setSubmitting(false);
      toast.success(t("quote.success"));
      clear();
      setView("list");
      setIsOpen(false);
    }, 600);
  };

  const triggerIdle =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-surface-foreground hover:bg-white/10"
      : "border-border bg-card text-foreground hover:bg-secondary";

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(o) => {
        setIsOpen(o);
        if (!o) setView("list");
      }}
    >
      <SheetTrigger asChild>
        <button
          className={`relative inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition-colors ${triggerIdle}`}
        >
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">{t("quote.request")}</span>
          {totalItems > 0 && (
            <Badge className="ms-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary p-0 px-1 text-xs text-primary-foreground">
              {totalItems}
            </Badge>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="flex h-full w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{t("quote.title")}</SheetTitle>
          <SheetDescription>
            {totalItems === 0
              ? t("quote.empty")
              : `${totalItems} ${t("quote.items")}`}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">{t("quote.empty")}</p>
            </div>
          </div>
        ) : view === "list" ? (
          <div className="flex min-h-0 flex-1 flex-col px-4 pt-4">
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pe-2">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-4 py-2">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-secondary/40">
                    {item.image && (
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-medium">{item.title}</h4>
                    <p className="truncate text-sm text-muted-foreground">
                      {item.options.map((o) => o.value).join(" • ")}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 flex-shrink-0"
                    onClick={() => removeItem(item.variantId)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="flex-shrink-0 border-t bg-background py-4">
              <Button variant="hero" size="lg" className="w-full" onClick={() => setView("form")}>
                {t("quote.submit")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col px-4 pt-4">
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pe-2">
              <div className="space-y-1.5">
                <Label htmlFor="q-name">{t("quote.form.name")}</Label>
                <Input id="q-name" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-company">{t("quote.form.company")}</Label>
                <Input id="q-company" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-email">{t("quote.form.email")}</Label>
                <Input id="q-email" type="email" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-phone">{t("quote.form.phone")}</Label>
                <Input id="q-phone" type="tel" inputMode="tel" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-message">{t("quote.form.message")}</Label>
                <Textarea id="q-message" rows={3} />
              </div>
            </div>
            <div className="flex-shrink-0 border-t bg-background py-4">
              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
                <Send className="h-4 w-4" /> {t("quote.form.send")}
              </Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
