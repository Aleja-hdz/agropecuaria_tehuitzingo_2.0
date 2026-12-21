export const BRAND_LOGO_FALLBACK = "/Logo.png";

const IMAGEKIT_BRANDS_BASE =
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/brands";

export interface BrandLogoConfig {
  url: string;
  /** "contain" respeta todo el logo; "cover" llena el círculo al 100% (útil si no corta letras) */
  fit?: "contain" | "cover";
  /** Zoom suave para logos horizontales con mucho margen blanco (ej. 1.35) */
  scale?: number;
}

const BRAND_LOGOS_BY_SLUG: Record<string, string> = {
  "zoetis": `${IMAGEKIT_BRANDS_BASE}/zoetis.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "comprovet": `${IMAGEKIT_BRANDS_BASE}/comprovet.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "fasa": `${IMAGEKIT_BRANDS_BASE}/fasa.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "aranda": `${IMAGEKIT_BRANDS_BASE}/aranda.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "maver": `${IMAGEKIT_BRANDS_BASE}/maver.jpg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "elanco": `${IMAGEKIT_BRANDS_BASE}/elanco.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "union": `${IMAGEKIT_BRANDS_BASE}/union.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "virbac": `${IMAGEKIT_BRANDS_BASE}/virbac.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "tornel": `${IMAGEKIT_BRANDS_BASE}/tornel.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "agrovet": `${IMAGEKIT_BRANDS_BASE}/agrovet.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "nutre-bien": `${IMAGEKIT_BRANDS_BASE}/nutre-bien.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "vedilab": `${IMAGEKIT_BRANDS_BASE}/vedilab.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "biochem": `${IMAGEKIT_BRANDS_BASE}/biochem.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "fiori": `${IMAGEKIT_BRANDS_BASE}/fiori.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "bio-zoo": `${IMAGEKIT_BRANDS_BASE}/bio-zoo.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "holland": `${IMAGEKIT_BRANDS_BASE}/holland.jpg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "whiskas": `${IMAGEKIT_BRANDS_BASE}/whiskas.jpg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "sanfer": `${IMAGEKIT_BRANDS_BASE}/sanfer.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "apiaba": `${IMAGEKIT_BRANDS_BASE}/apiaba.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "aranda-pets": `${IMAGEKIT_BRANDS_BASE}/aranda-pets.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "dechra": `${IMAGEKIT_BRANDS_BASE}/dechra.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "ganador": `${IMAGEKIT_BRANDS_BASE}/ganador.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "laboratorios-pier": `${IMAGEKIT_BRANDS_BASE}/laboratorios-pier.jpg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "minino": `${IMAGEKIT_BRANDS_BASE}/minino.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "panavet": `${IMAGEKIT_BRANDS_BASE}/panavet.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "pedigree": `${IMAGEKIT_BRANDS_BASE}/pedigree.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "perron": `${IMAGEKIT_BRANDS_BASE}/perron.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "poder-canino": `${IMAGEKIT_BRANDS_BASE}/poder-canino.jpeg?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "provetmex": `${IMAGEKIT_BRANDS_BASE}/provetmex.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "riverfarma": `${IMAGEKIT_BRANDS_BASE}/riverfarma.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
  "super-cria": `${IMAGEKIT_BRANDS_BASE}/super-cria.png?tr=w-200,h-200,cm-pad_resize,f-auto`,
};

export function getBrandLogoUrl(slug: string): string {
  return BRAND_LOGOS_BY_SLUG[slug] ?? BRAND_LOGO_FALLBACK;
}