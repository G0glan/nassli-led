import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import {
  ArrowLeft,
  Award,
  Banknote,
  Building,
  Building2,
  CalendarDays,
  Clapperboard,
  Droplet,
  Factory,
  Fuel,
  Globe2,
  HardHat,
  Landmark,
  Lightbulb,
  Lamp,
  MapPin,
  Minus,
  Mountain,
  Plane,
  Radio,
  Shield,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { BrandLogo } from "@/components/BrandLogo";
import { NetworkMotif } from "@/components/NetworkMotif";
import { fetchProducts, CATEGORIES } from "@/lib/catalog";
import aramcoLogo from "@/assets/partners/aramco.png.asset.json";
import sabicLogo from "@/assets/partners/sabic.png.asset.json";
import stcLogo from "@/assets/partners/stc.png.asset.json";
import riyadbankLogo from "@/assets/partners/riyadbank.png.asset.json";
import amccinemasLogo from "@/assets/partners/amccinemas.png.asset.json";
import sbgLogo from "@/assets/partners/sbg.png.asset.json";
import neomLogo from "@/assets/partners/neom.png.asset.json";
import maadenLogo from "@/assets/partners/maaden.png.asset.json";
import rcuLogo from "@/assets/partners/rcu.png.asset.json";
import gacaLogo from "@/assets/partners/gaca.png.asset.json";
import diriyahLogo from "@/assets/partners/diriyah.png.asset.json";
import { useT, type TKey } from "@/lib/i18n";
import heroImage from "@/assets/hero-lighting.jpg";

const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: () => fetchProducts(),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "نسلي للإضاءة LED | حلول إضاءة متكاملة بمعايير عالمية" },
      {
        name: "description",
        content:
          "نسلي — مُصنّع عالمي المستوى لحلول إضاءة LED الصناعية والتجارية في منطقة الشرق الأوسط وشمال أفريقيا منذ 2010. ضمان 5 سنوات وشهادات ISO.",
      },
      { property: "og:title", content: "نسلي للإضاءة LED | حلول إضاءة متكاملة" },
      {
        property: "og:description",
        content: "حلول إضاءة LED بمعايير عالمية، الخيار الأول في منطقة الشرق الأوسط وشمال أفريقيا.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Index,
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-surface-dark text-surface-muted">
      تعذّر تحميل المتجر. يرجى التحديث.
    </div>
  ),
});

const categories: { icon: typeof Lightbulb; key: TKey; descKey: TKey; href: string }[] = [
  { icon: Lightbulb, key: "cat.indoor", descKey: "cat.indoor.desc", href: "/#products" },
  { icon: Lamp, key: "cat.outdoor", descKey: "cat.outdoor.desc", href: "/#products" },
  { icon: Factory, key: "cat.industrial", descKey: "cat.industrial.desc", href: "/#products" },
  { icon: Minus, key: "cat.linear", descKey: "cat.linear.desc", href: "/#products" },
];

const stats: { icon: typeof Award; label: TKey; value: TKey }[] = [
  { icon: CalendarDays, label: "about.founded", value: "about.foundedV" },
  { icon: MapPin, label: "about.hq", value: "about.hqV" },
  { icon: Globe2, label: "about.region", value: "about.regionV" },
  { icon: ShieldCheck, label: "about.iso", value: "about.isoV" },
  { icon: Award, label: "about.warranty", value: "about.warrantyV" },
];

const features: { icon: typeof Zap; title: TKey; text: TKey }[] = [
  { icon: Zap, title: "feat.eff", text: "feat.eff.text" },
  { icon: Sparkles, title: "feat.light", text: "feat.light.text" },
  { icon: ShieldCheck, title: "feat.quality", text: "feat.quality.text" },
  { icon: Award, title: "feat.durable", text: "feat.durable.text" },
];

const partners: { name: string; icon: LucideIcon; logo: string | null }[] = [
  { name: "Saudi Aramco", icon: Fuel, logo: aramcoLogo.url },
  { name: "SABIC", icon: Droplet, logo: sabicLogo.url },
  { name: "STC", icon: Radio, logo: stcLogo.url },
  { name: "Riyadh Bank", icon: Banknote, logo: riyadbankLogo.url },
  { name: "AMC Cinemas", icon: Clapperboard, logo: amccinemasLogo.url },
  { name: "Saudi Binladin Group", icon: HardHat, logo: sbgLogo.url },
  { name: "NEOM", icon: Building, logo: neomLogo.url },
  { name: "Maaden", icon: Mountain, logo: maadenLogo.url },
  { name: "Royal Commission for AlUla", icon: Landmark, logo: rcuLogo.url },
  { name: "King Khalid Int'l Airport", icon: Plane, logo: gacaLogo.url },
  { name: "Diriyah Gate", icon: Building2, logo: diriyahLogo.url },
  { name: "Ministry of Defense", icon: Shield, logo: null },
];

function PartnerLogo({ partner }: { partner: (typeof partners)[number] }) {
  const [failed, setFailed] = useState(false);
  const Icon = partner.icon;
  return (
    <div className="flex shrink-0 items-center gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-surface-muted transition-colors hover:border-primary/50 hover:text-surface-foreground">
      {!partner.logo || failed ? (
        <Icon className="h-8 w-8 text-primary" />
      ) : (
        <img
          src={partner.logo}
          alt={`${partner.name} logo`}
          width={48}
          height={48}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-10 w-10 rounded-sm bg-white object-contain p-1"
        />
      )}
      <span className="whitespace-nowrap text-base font-medium">{partner.name}</span>
    </div>
  );
}

function Index() {
  const t = useT();
  const { data: products } = useSuspenseQuery(productsQuery);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.node.productType === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden surface-dark">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="مبنى تجاري مُضاء بإضاءة LED من نسلي"
            width={1600}
            height={1000}
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/85 to-surface-dark/50" />
          <div className="absolute inset-0 ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-surface-dark via-surface-dark/70 to-transparent" />
        </div>
        <NetworkMotif className="pointer-events-none absolute top-10 hidden w-72 text-primary opacity-60 lg:block ltr:right-6 rtl:left-6" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              {t("hero.badge")}
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.15] text-surface-foreground sm:text-6xl lg:text-7xl">
              {t("hero.title")} <span className="text-primary text-glow">{t("hero.titleAccent")}</span>{" "}
              {t("hero.titleEnd")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-surface-muted">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#products">
                  {t("hero.cta")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
                </a>
              </Button>
              <Button variant="glass" size="xl" asChild className="border-white/20 text-surface-foreground hover:bg-white/10">
                <a href="#about">{t("hero.cta2")}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About / stats strip */}
      <section id="about" className="surface-dark border-y border-white/10 bg-surface-dark-2">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-5 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="text-xs uppercase tracking-wide text-surface-muted">{t(s.label)}</span>
              <span className="font-display text-sm font-bold text-surface-foreground">{t(s.value)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{t("cat.title")}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">{t("cat.subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <a
              key={c.key}
              href={c.href}
              className="surface-dark group relative overflow-hidden rounded-xl border border-white/10 bg-surface-dark p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-[var(--shadow-glow)]"
            >
              <NetworkMotif className="pointer-events-none absolute -top-4 w-28 text-primary opacity-10 transition-opacity duration-300 group-hover:opacity-25 ltr:-right-4 rtl:-left-4" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-bold text-surface-foreground">
                {t(c.key)}
              </h3>
              <p className="relative mt-1 text-sm text-surface-muted">{t(c.descKey)}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            {t("feat.title")}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold">{t(f.title)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(f.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{t("products.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("products.subtitle")}</p>
          </div>
          <span className="text-sm text-muted-foreground">
            {products.length} {t("products.count")}
          </span>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {["all", ...CATEGORIES].map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {cat === "all" ? t("products.all") : cat}
              </button>
            );
          })}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-24 text-center">
            <NetworkMotif className="mx-auto w-24 text-primary opacity-70" />
            <p className="mt-4 text-lg font-medium">{t("products.empty")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("products.emptyText")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Partners */}
      <section id="partners" className="surface-dark border-t border-white/10 bg-surface-dark">
        <div className="py-16">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-surface-foreground sm:text-4xl">
              {t("partners.title")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-surface-muted">{t("partners.subtitle")}</p>
          </div>
          <div className="marquee mt-10">
            <div className="marquee-track">
              {[...partners, ...partners].map((partner, i) => (
                <PartnerLogo key={`${partner.name}-${i}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
          <Building2 className="h-10 w-10 text-primary" />
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("footer.tagline")}</h2>
          <p className="max-w-2xl text-muted-foreground">{t("brand.tagline")}</p>
          <Button variant="hero" size="xl" asChild>
            <a href="#products">{t("hero.cta")}</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="surface-dark border-t border-white/10 bg-surface-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <BrandLogo tone="dark" />
            <a
              href="https://nassli-led.com.sa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-surface-muted transition-colors hover:text-primary"
            >
              nassli-led.com.sa
            </a>
          </div>
          <p className="text-center text-sm text-surface-muted sm:text-end">
            © {new Date().getFullYear()} نسلي للإضاءة LED. {t("footer.rights")}.
            <br className="hidden sm:block" /> {t("footer.hq")}.
          </p>
        </div>
      </footer>
    </div>
  );
}
