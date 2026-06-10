import { Link } from "@tanstack/react-router";
import nassliLogo from "@/assets/nassli-logo.png.asset.json";

interface BrandLogoProps {
  className?: string;
  tone?: "light" | "dark";
}

/** Nassli official wordmark logo. */
export function BrandLogo({ className, tone = "light" }: BrandLogoProps) {
  return (
    <Link to="/" className={className} aria-label="nassli LED Lights">
      <img
        src={nassliLogo.url}
        alt="nassli LED Lights"
        width={297}
        height={62}
        className={"h-9 w-auto " + (tone === "dark" ? "" : "")}
      />
    </Link>
  );
}
