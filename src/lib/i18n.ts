import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Lang = "ar" | "en";

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set, get) => ({
      lang: "ar",
      setLang: (lang) => set({ lang }),
      toggle: () => set({ lang: get().lang === "ar" ? "en" : "ar" }),
    }),
    {
      name: "nassli-lang",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

type Dict = Record<string, { ar: string; en: string }>;

export const dict = {
  // Nav
  "nav.products": { ar: "المنتجات", en: "Products" },
  "nav.about": { ar: "عن نسلي", en: "About" },
  "nav.projects": { ar: "مشاريعنا", en: "Projects" },
  "nav.partners": { ar: "الشركاء", en: "Partners" },
  "nav.contact": { ar: "اتصل بنا", en: "Contact" },
  "nav.home": { ar: "الرئيسية", en: "Home" },

  // Brand
  "brand.tagline": { ar: "حلول إضاءة متكاملة", en: "Integrated lighting solutions" },

  // Hero
  "hero.badge": {
    ar: "مُصنّع عالمي المستوى · منذ 2010",
    en: "World-class manufacturer · Since 2010",
  },
  "hero.title": { ar: "إضاءة", en: "Light that" },
  "hero.titleAccent": { ar: "تُشكّل", en: "shapes" },
  "hero.titleEnd": { ar: "المساحات", en: "space" },
  "hero.subtitle": {
    ar: "نسلي تجمع بين أرقى التصاميم والمواد والتقنيات لتقديم حلول إضاءة LED مصممة خصيصاً لأكثر التطبيقات تطلباً في منطقة الشرق الأوسط وشمال أفريقيا.",
    en: "Nassli brings together the finest designs, materials and technology to deliver tailor-made LED lighting solutions for the most demanding applications across the MENA region.",
  },
  "hero.cta": { ar: "استعرض المنتجات", en: "Browse Products" },
  "hero.cta2": { ar: "لماذا نسلي", en: "Why Nassli" },

  // Categories
  "cat.title": { ar: "فئات المنتجات", en: "Product Categories" },
  "cat.subtitle": {
    ar: "حلول إضاءة LED للتطبيقات الداخلية والخارجية والصناعية",
    en: "LED lighting solutions for indoor, outdoor and industrial applications",
  },
  "cat.indoor": { ar: "الإضاءة الداخلية", en: "Indoor Lighting" },
  "cat.indoor.desc": { ar: "داون لايت، بانل، إضاءة خطية", en: "Downlights, panels, linear" },
  "cat.outdoor": { ar: "الإضاءة الخارجية", en: "Outdoor Lighting" },
  "cat.outdoor.desc": { ar: "إنارة الشوارع والكشافات", en: "Street lights & floodlights" },
  "cat.industrial": { ar: "الإضاءة الصناعية", en: "Industrial Lighting" },
  "cat.industrial.desc": { ar: "هاي باي ومستودعات", en: "High bays & warehouses" },
  "cat.linear": { ar: "الإضاءة الخطية", en: "Linear Lighting" },
  "cat.linear.desc": { ar: "أنظمة خطية معمارية", en: "Architectural linear systems" },

  // About strip
  "about.founded": { ar: "تأسست عام", en: "Founded" },
  "about.foundedV": { ar: "2010", en: "2010" },
  "about.hq": { ar: "المقر الرئيسي", en: "Headquarters" },
  "about.hqV": { ar: "فيينا، النمسا", en: "Vienna, Austria" },
  "about.region": { ar: "نطاق الخدمة", en: "Coverage" },
  "about.regionV": { ar: "الشرق الأوسط وشمال أفريقيا", en: "MENA Region" },
  "about.iso": { ar: "الشهادات", en: "Certifications" },
  "about.isoV": { ar: "ISO 9001 / 14001 / 45001", en: "ISO 9001 / 14001 / 45001" },
  "about.warranty": { ar: "الضمان", en: "Warranty" },
  "about.warrantyV": { ar: "ضمان 5 سنوات", en: "5-Year Warranty" },

  // Features
  "feat.title": { ar: "تصنيع بمعايير عالمية", en: "Manufactured to world-class standards" },
  "feat.eff": { ar: "كفاءة عالية", en: "High Efficiency" },
  "feat.eff.text": {
    ar: "محركات LED بكفاءة 110–120 لومن/واط دون تدهور أو انحراف في درجة الحرارة اللونية.",
    en: "110–120 Lm/W LED engines with no decay or color shift.",
  },
  "feat.light": { ar: "إضاءة نقية", en: "Pure Light" },
  "feat.light.text": {
    ar: "خالية من الرصاص والزئبق والأشعة فوق البنفسجية. مؤشر CRI أعلى من 80%.",
    en: "No PB, Hg or UV. CRI greater than 80%.",
  },
  "feat.quality": { ar: "جودة معتمدة", en: "Certified Quality" },
  "feat.quality.text": {
    ar: "تصنيع معتمد وفق معايير ISO 9001 و14001 و45001.",
    en: "ISO 9001, 14001 & 45001 certified manufacturing.",
  },
  "feat.durable": { ar: "صُنعت لتدوم", en: "Built to Last" },
  "feat.durable.text": {
    ar: "عمر تشغيلي يتجاوز 50,000 ساعة مدعوم بضمان 5 سنوات.",
    en: "Over 50,000 hours, backed by a 5-year warranty.",
  },

  // Products
  "products.title": { ar: "منتجات مختارة", en: "Featured Products" },
  "products.subtitle": {
    ar: "داون لايت LED داخلي، مُصمّم ليؤدي بكفاءة.",
    en: "Indoor LED downlights, engineered to perform.",
  },
  "products.count": { ar: "منتج", en: "products" },
  "products.all": { ar: "الكل", en: "All" },
  "products.empty": { ar: "لا توجد منتجات", en: "No products found" },
  "products.emptyText": {
    ar: "أخبرني بما تريد عرضه وسأضيفه إلى متجرك.",
    en: "Tell me what you'd like to sell and I'll add it.",
  },
  "products.from": { ar: "يبدأ من", en: "From" },
  "products.options": { ar: "الخيارات", en: "Options" },

  // Quote
  "quote.request": { ar: "طلب عرض سعر", en: "Request Quote" },
  "quote.add": { ar: "أضف لطلب العرض", en: "Add to Quote" },
  "quote.added": { ar: "أُضيف إلى طلب عرض السعر", en: "Added to quote request" },
  "quote.title": { ar: "طلب عرض سعر", en: "Quote Request" },
  "quote.empty": { ar: "قائمة عرض السعر فارغة", en: "Your quote list is empty" },
  "quote.items": { ar: "عنصر في طلبك", en: "items in your request" },
  "quote.submit": { ar: "إرسال طلب عرض السعر", en: "Submit Quote Request" },
  "quote.qty": { ar: "الكمية", en: "Quantity" },
  "quote.form.name": { ar: "الاسم الكامل", en: "Full name" },
  "quote.form.company": { ar: "الشركة / المؤسسة", en: "Company" },
  "quote.form.email": { ar: "البريد الإلكتروني", en: "Email" },
  "quote.form.phone": { ar: "رقم الهاتف", en: "Phone" },
  "quote.form.message": { ar: "تفاصيل إضافية", en: "Additional details" },
  "quote.form.send": { ar: "إرسال الطلب", en: "Send request" },
  "quote.success": {
    ar: "تم استلام طلبك. سيتواصل معك فريقنا قريباً.",
    en: "Your request was received. Our team will contact you shortly.",
  },

  // Spec table
  "spec.title": { ar: "المواصفات الفنية", en: "Specifications" },
  "spec.voltage": { ar: "الجهد الكهربائي", en: "Voltage" },
  "spec.cct": { ar: "درجة الحرارة اللونية", en: "Color Temperature" },
  "spec.cri": { ar: "مؤشر تجسيد الألوان CRI", en: "CRI" },
  "spec.beam": { ar: "زاوية الإضاءة", en: "Beam Angle" },
  "spec.ip": { ar: "درجة الحماية IP", en: "IP Rating" },
  "spec.life": { ar: "عمر المنتج", en: "Lifespan" },
  "spec.cert": { ar: "الشهادات", en: "Certifications" },
  "spec.warranty": { ar: "الضمان", en: "Warranty" },
  "spec.power": { ar: "الطاقة بالواط", en: "Wattage" },

  // Spec values (generic defaults)
  "specv.voltage": { ar: "220–240 فولت", en: "220–240V AC" },
  "specv.cct": { ar: "2700K – 6000K", en: "2700K – 6000K" },
  "specv.cri": { ar: "أكبر من 80", en: "> 80" },
  "specv.beam": { ar: "60° / 90°", en: "60° / 90°" },
  "specv.life": { ar: "أكثر من 50,000 ساعة", en: "> 50,000 hours" },
  "specv.cert": { ar: "CE · ISO 9001/14001/45001", en: "CE · ISO 9001/14001/45001" },
  "specv.warranty": { ar: "5 سنوات", en: "5 Years" },

  // Applications
  "app.title": { ar: "تطبيقات المنتج", en: "Applications" },
  "app.commercial": { ar: "المباني التجارية", en: "Commercial buildings" },
  "app.retail": { ar: "المتاجر والمعارض", en: "Retail & showrooms" },
  "app.hospitality": { ar: "الفنادق والضيافة", en: "Hospitality" },
  "app.office": { ar: "المكاتب", en: "Offices" },
  "app.residential": { ar: "المجمعات السكنية", en: "Residential" },

  // Partners
  "partners.title": { ar: "شركاء النجاح", en: "Partners of success" },
  "partners.subtitle": {
    ar: "موثوقون في مشاريع كبرى عبر منطقة الشرق الأوسط وشمال أفريقيا.",
    en: "Trusted on landmark projects across the Middle East and North Africa.",
  },

  // Footer / contact
  "footer.tagline": {
    ar: "الخيار الأول في منطقة الشرق الأوسط وشمال أفريقيا.",
    en: "The preferred choice in the MENA region.",
  },
  "footer.rights": { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  "footer.hq": { ar: "المقر الرئيسي: فيينا، النمسا", en: "Headquartered in Vienna, Austria" },

  // Product page
  "product.back": { ar: "العودة إلى المتجر", en: "Back to store" },
  "product.notFound": { ar: "المنتج غير موجود", en: "Product not found" },
  "product.failed": {
    ar: "تعذّر تحميل هذا المنتج. يرجى التحديث.",
    en: "Failed to load this product. Please refresh.",
  },
  "product.noImage": { ar: "لا توجد صورة", en: "No image" },

  // Search
  "search.placeholder": { ar: "ابحث عن منتج...", en: "Search products..." },
} satisfies Dict;

export type TKey = keyof typeof dict;

export function useT() {
  const lang = useLangStore((s) => s.lang);
  return (key: TKey) => dict[key]?.[lang] ?? key;
}
