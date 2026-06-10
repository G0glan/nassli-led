// Local product catalog — built from the Nassli product spreadsheet.
// Product data lives in `products-data.ts`. Edit that file to change products.
import downlightImg from "@/assets/products/downlight.jpg";
import panelImg from "@/assets/products/panel.jpg";
import linearImg from "@/assets/products/linear.jpg";
import streetlightImg from "@/assets/products/streetlight.jpg";
import highbayImg from "@/assets/products/highbay.jpg";
import floodlightImg from "@/assets/products/floodlight.jpg";
import { PRODUCTS, type ProductInput } from "@/lib/products-data";

export interface ProductSpecs {
  voltage: string;
  cct: string;
  cri: string;
  beam: string;
  lifespan: string;
  ip: string;
  warranty: string;
  certifications: string[];
  applications: string[];
}

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    vendor: string;
    productType: string;
    specs: ProductSpecs;
    priceRange: {
      minVariantPrice: { amount: string; currencyCode: string };
    };
    images: {
      edges: Array<{ node: { url: string; altText: string | null } }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: { amount: string; currencyCode: string };
          availableForSale: boolean;
          selectedOptions: Array<{ name: string; value: string }>;
        };
      }>;
    };
    options: Array<{ name: string; values: string[] }>;
  };
}

const CURRENCY = "SAR";

// Real catalog photos, one per product handle, extracted from the Nassli
// LED catalog. Eagerly imported so Vite hashes/optimizes each asset.
const HERO_IMAGES = import.meta.glob<string>(
  "@/assets/products/heroes/*.jpg",
  { eager: true, import: "default", query: "?url" }
);

const HERO_BY_HANDLE: Record<string, string> = {};
for (const [path, url] of Object.entries(HERO_IMAGES)) {
  const handle = path.split("/").pop()!.replace(/\.jpg$/, "");
  HERO_BY_HANDLE[handle] = url as string;
}

// Use the product's real photo; fall back to a representative category image.
function resolveImage(input: ProductInput): string {
  const hero = HERO_BY_HANDLE[input.handle];
  if (hero) return hero;
  const h = input.handle;
  const type = input.productType;
  if (type === "إضاءة خطية") return linearImg;
  if (type === "إضاءة صناعية") return highbayImg;
  if (type === "إضاءة خارجية") {
    if (/street|road|انارة-شوارع/.test(h)) return streetlightImg;
    return floodlightImg;
  }
  // إضاءة داخلية
  if (/panel|لوحة|بانل/.test(h)) return panelImg;
  return downlightImg;
}

function buildProduct(input: ProductInput, index: number): ShopifyProduct {
  const watts = input.watts.length ? input.watts : [0];
  const variants = watts.map((w, i) => {
    const amount = (input.basePrice + i * Math.round(input.basePrice * 0.35)).toFixed(2);
    return {
      node: {
        id: `${input.handle}-${w}w`,
        title: `${w}W`,
        price: { amount, currencyCode: CURRENCY },
        availableForSale: true,
        selectedOptions: [{ name: "الطاقة", value: `${w}W` }],
      },
    };
  });

  return {
    node: {
      id: `nassli-${index + 1}`,
      title: input.title,
      description: input.description,
      handle: input.handle,
      vendor: "نسلي",
      productType: input.productType,
      specs: {
        voltage: input.voltage,
        cct: input.cct,
        cri: input.cri,
        beam: input.beam,
        lifespan: input.lifespan,
        ip: input.ip,
        warranty: input.warranty,
        certifications: input.certifications,
        applications: input.applications,
      },
      priceRange: {
        minVariantPrice: {
          amount: variants[0].node.price.amount,
          currencyCode: CURRENCY,
        },
      },
      images: {
        edges: [{ node: { url: resolveImage(input), altText: input.title } }],
      },
      variants: { edges: variants },
      options: [{ name: "الطاقة", values: watts.map((w) => `${w}W`) }],
    },
  };
}

const CATALOG: ShopifyProduct[] = PRODUCTS.map(buildProduct);

/** Distinct product categories in catalog order. */
export const CATEGORIES: string[] = Array.from(
  new Set(PRODUCTS.map((p) => p.productType)),
);

export async function fetchProducts(): Promise<ShopifyProduct[]> {
  return CATALOG;
}

export async function fetchProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  return CATALOG.find((p) => p.node.handle === handle) ?? null;
}

export function formatPrice(amount: string | number, currencyCode = CURRENCY) {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  try {
    return new Intl.NumberFormat("ar-SA", {
      style: "currency",
      currency: currencyCode,
    }).format(value);
  } catch {
    return `${currencyCode} ${value.toFixed(2)}`;
  }
}
