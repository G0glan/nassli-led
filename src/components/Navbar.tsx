import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LanguageToggle } from "@/components/LanguageToggle";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { useT } from "@/lib/i18n";

export function Navbar() {
  const t = useT();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-surface-dark/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo tone="dark" />

        <nav className="hidden items-center gap-7 text-sm font-medium text-surface-muted md:flex">
          <a href="/#products" className="transition-colors hover:text-surface-foreground">
            {t("nav.products")}
          </a>
          <a href="/#about" className="transition-colors hover:text-surface-foreground">
            {t("nav.about")}
          </a>
          <a href="/#projects" className="transition-colors hover:text-surface-foreground">
            {t("nav.projects")}
          </a>
          <a href="/#partners" className="transition-colors hover:text-surface-foreground">
            {t("nav.partners")}
          </a>
          <a href="/#contact" className="transition-colors hover:text-surface-foreground">
            {t("nav.contact")}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label={t("search.placeholder")}
            className="hidden h-9 w-9 items-center justify-center rounded-md text-surface-muted transition-colors hover:bg-white/10 hover:text-surface-foreground sm:inline-flex"
          >
            <Search className="h-5 w-5" />
          </button>
          <LanguageToggle tone="dark" />
          <QuoteDrawer tone="dark" />
        </div>
      </div>
    </header>
  );
}
