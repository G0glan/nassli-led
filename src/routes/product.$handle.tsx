import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { useQuoteStore } from "@/stores/quoteStore";
import { fetchProductByHandle } from "@/lib/catalog";
import { useT, type TKey } from "@/lib/i18n";

const productQuery = (handle: string) =>
  queryOptions({
    queryKey: ["product", handle],
    queryFn: () => fetchProductByHandle(handle),
  });

export const Route = createFileRoute("/product/$handle")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.handle.replace(/-/g, " ")} — نسلي للإضاءة LED` },
      {
        name: "description",
        content: "منتج إضاءة LED من نسلي. استعرض المواصفات الفنية واطلب عرض سعر.",
      },
    ],
  }),
  loader: ({ context, params }) => context.queryClient.ensureQueryData(productQuery(params.handle)),
  component: ProductDetail,
  errorComponent: () => <ErrorView />,
  notFoundComponent: () => <NotFound />,
});

function ErrorView() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">
        تعذّر تحميل هذا المنتج. يرجى التحديث.
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-2xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-bold">المنتج غير موجود</h1>
        <Button variant="hero" className="mt-6" asChild>
          <Link to="/">العودة إلى المتجر</Link>
        </Button>
      </div>
    </div>
  );
}

function ProductDetail() {
  const t = useT();
  const { handle } = useParams({ from: "/product/$handle" });
  const { data: product } = useSuspenseQuery(productQuery(handle));
  const addItem = useQuoteStore((state) => state.addItem);

  const variants = product?.node.variants.edges ?? [];
  const [selectedVariantId, setSelectedVariantId] = useState(variants[0]?.node.id);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return <NotFound />;

  const node = product.node;
  const images = node.images.edges;
  const specs = node.specs;
  const specRows = (
    [
      { label: "spec.voltage", value: specs.voltage },
      { label: "spec.cct", value: specs.cct },
      { label: "spec.cri", value: specs.cri },
      { label: "spec.beam", value: specs.beam },
      { label: "spec.ip", value: specs.ip },
      { label: "spec.life", value: specs.lifespan },
      { label: "spec.cert", value: specs.certifications.join(" · ") },
      { label: "spec.warranty", value: specs.warranty },
    ] as { label: TKey; value: string }[]
  ).filter((r) => r.value);
  const applications = specs.applications;
  const selectedVariant =
    variants.find((v) => v.node.id === selectedVariantId)?.node ?? variants[0]?.node;

  const handleRequestQuote = () => {
    if (!selectedVariant) return;
    addItem({
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      options: selectedVariant.selectedOptions || [],
    });
    toast.success(t("quote.added"));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Button variant="ghost" size="sm" asChild className="mb-6 text-muted-foreground">
          <Link to="/">
            <ArrowRight className="h-4 w-4 ltr:rotate-180" /> {t("product.back")}
          </Link>
        </Button>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-white">
              {images[activeImage]?.node ? (
                <img
                  src={images[activeImage].node.url}
                  alt={images[activeImage].node.altText || node.title}
                  className="h-full w-full object-contain p-6"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  {t("product.noImage")}
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex flex-wrap gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-20 overflow-hidden rounded-lg border-2 bg-white transition-colors ${
                      i === activeImage ? "border-primary" : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <img src={img.node.url} alt="" className="h-full w-full object-contain p-1.5" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {node.vendor && (
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                {node.vendor}
              </span>
            )}
            <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{node.title}</h1>

            {node.description && (
              <p className="mt-5 leading-relaxed text-muted-foreground">{node.description}</p>
            )}

            {/* Variant / wattage selector */}
            {variants.length > 1 && (
              <div className="mt-8">
                <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  {t("spec.power")}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {variants.map((v) => {
                    const active = v.node.id === selectedVariant?.id;
                    return (
                      <button
                        key={v.node.id}
                        onClick={() => setSelectedVariantId(v.node.id)}
                        className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors ${
                          active
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 text-primary" />}
                        {v.node.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Button variant="hero" size="xl" className="w-full sm:w-auto" onClick={handleRequestQuote}>
                <FileText className="h-5 w-5" /> {t("quote.request")}
              </Button>
            </div>

            {/* Spec table */}
            <div className="mt-10">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide">
                {t("spec.title")}
              </h2>
              <dl className="mt-4 overflow-hidden rounded-xl border border-border">
                {specRows.map((row, i) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-2 gap-4 px-4 py-3 text-sm ${
                      i % 2 === 0 ? "bg-card" : "bg-secondary/40"
                    }`}
                  >
                    <dt className="font-medium text-muted-foreground">{t(row.label)}</dt>
                    <dd className="font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Applications */}
            <div className="mt-10">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide">
                {t("app.title")}
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {applications.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
