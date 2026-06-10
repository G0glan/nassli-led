import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ShopifyProduct } from "@/lib/catalog";

export interface QuoteItem {
  id: string;
  handle: string;
  title: string;
  image: string | null;
  variantId: string;
  variantTitle: string;
  price: { amount: string; currencyCode: string };
  options: Array<{ name: string; value: string }>;
  quantity: number;
}

interface QuoteStore {
  items: QuoteItem[];
  addItem: (input: {
    product: ShopifyProduct;
    variantId: string;
    variantTitle: string;
    price: { amount: string; currencyCode: string };
    options: Array<{ name: string; value: string }>;
    quantity?: number;
  }) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clear: () => void;
}

export const useQuoteStore = create<QuoteStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: ({ product, variantId, variantTitle, price, options, quantity = 1 }) => {
        const node = product.node;
        const existing = get().items.find((i) => i.variantId === variantId);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.variantId === variantId ? { ...i, quantity: i.quantity + quantity } : i,
            ),
          });
          return;
        }
        set({
          items: [
            ...get().items,
            {
              id: node.id,
              handle: node.handle,
              title: node.title,
              image: node.images.edges[0]?.node.url ?? null,
              variantId,
              variantTitle,
              price,
              options,
              quantity,
            },
          ],
        });
      },
      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i) => i.variantId !== variantId) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.variantId === variantId ? { ...i, quantity } : i,
          ),
        });
      },
      removeItem: (variantId) =>
        set({ items: get().items.filter((i) => i.variantId !== variantId) }),
      clear: () => set({ items: [] }),
    }),
    {
      name: "nassli-quote",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
