import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Plus, Settings2 } from "lucide-react";
import { toast } from "sonner";
import { useQuoteStore } from "@/stores/quoteStore";
import { type ShopifyProduct } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const t = useT();
  const addItem = useQuoteStore((state) => state.addItem);

  const node = product.node;
  const image = node.images.edges[0]?.node;
  const variants = node.variants.edges;
  const firstVariant = variants[0]?.node;
  const hasMultipleVariants = variants.length > 1;

  // Try to surface a wattage / power spec badge from options or variant titles.
  const powerOption = node.options.find((o) =>
    /watt|power|الطاقة|واط/i.test(o.name),
  );
  const wattBadge = powerOption?.values[0] ?? null;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstVariant) return;
    addItem({
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      options: firstVariant.selectedOptions || [],
    });
    toast.success(t("quote.added"));
  };

  return (
    <Link
      to="/product/$handle"
      params={{ handle: node.handle }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        {image ? (
          <img
            src={image.url}
            alt={image.altText || node.title}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            {t("product.noImage")}
          </div>
        )}
        {wattBadge && (
          <span className="absolute top-3 inline-flex items-center rounded-md bg-surface-dark px-2.5 py-1 text-xs font-bold text-primary ltr:left-3 rtl:right-3">
            {wattBadge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {node.vendor && (
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {node.vendor}
          </span>
        )}
        <h3 className="mt-1 line-clamp-2 font-display text-lg font-bold leading-snug">
          {node.title}
        </h3>
        {node.description && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{node.description}</p>
        )}
        <div className="mt-4 flex items-center justify-between gap-3 pt-2">
          {hasMultipleVariants ? (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Settings2 className="h-4 w-4" />
              {variants.length} {t("products.options")}
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">{node.productType}</span>
          )}
          <Button variant="hero" size="sm" onClick={handleAdd}>
            <Plus className="h-4 w-4" /> {t("quote.add")}
          </Button>
        </div>
      </div>
    </Link>
  );
}
