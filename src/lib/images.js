// Senza la barra finale, che altrimenti raddoppierebbe nei percorsi
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, "");
const BUCKET = "project-images";

// Su Netlify le immagini passano dall'Image CDN, che le ridimensiona e
// sceglie AVIF/WebP in base al browser. In locale si usa il file originale.
const USE_CDN = import.meta.env.VITE_IMAGE_CDN === "true";

const WIDTHS = [480, 800, 1200, 1600, 2000];

// Da quello che c'è nel database all'indirizzo reale del file:
// percorso nel bucket (focusone/home.webp), URL completo o file in public/ (/images/...)
export function imageUrl(src) {
  if (!src) return null;
  if (src.startsWith("/") || /^https?:\/\//.test(src)) return src;
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${src}`;
}

function cdnUrl(url, width) {
  return `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}&q=80`;
}

// Attributi src, srcSet e sizes per un <img>, senza mai ingrandire l'originale
export function responsiveImage(image, sizes) {
  const url = imageUrl(image?.src);
  if (!url) return null;
  if (!USE_CDN) return { src: url };

  const widths = image.width
    ? [...WIDTHS.filter((width) => width < image.width), image.width]
    : WIDTHS;

  return {
    src: cdnUrl(url, widths.find((width) => width >= 1200) ?? widths.at(-1)),
    srcSet: widths.map((width) => `${cdnUrl(url, width)} ${width}w`).join(", "),
    sizes,
  };
}

// Scarica in anticipo un'immagine, con la stessa scelta di srcset del browser
export function preloadImage(attributes) {
  if (!attributes) return;
  const image = new Image();
  if (attributes.sizes) image.sizes = attributes.sizes;
  if (attributes.srcSet) image.srcset = attributes.srcSet;
  image.src = attributes.src;
}

// Larghezza a cui viene mostrata una schermata nel carosello, per dispositivo
const SCREEN_SIZES = {
  desktop: "(min-width: 1200px) 1140px, 100vw",
  tablet: "(min-width: 1200px) 420px, 40vw",
  mobile: "(min-width: 1200px) 280px, 25vw",
};

export function screenAttributes(image) {
  return responsiveImage(
    image,
    SCREEN_SIZES[image?.device] ?? SCREEN_SIZES.desktop,
  );
}
