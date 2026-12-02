import { useState } from "react";
import { screenAttributes } from "../../lib/images";

const SHADOW = "shadow-[0_18px_40px_rgba(0,0,0,0.45)]";

// Proporzioni di riserva, usate solo se il database non ha le dimensioni
const FALLBACK_RATIO = { desktop: 16 / 10, tablet: 3 / 4, mobile: 9 / 19.5 };

// Spazio occupato dalla cornice attorno allo schermo, in px: [verticale, orizzontale]
// desktop: barra del browser (24) + bordo (1+1) · tablet: bordo 9+9 · telefono: bordo 6+6
const CHROME = { desktop: [26, 2], tablet: [18, 18], mobile: [12, 12] };

// Larghezza massima che fa stare la cornice intera nello stage (che è un
// container di tipo size): limitata dalla larghezza o dall'altezza disponibile,
// così lo schermo mantiene sempre le proporzioni della schermata.
function frameWidth(device, ratio) {
  const [vertical, horizontal] = CHROME[device];
  return `min(100cqw, calc((100cqh - ${vertical}px) * ${ratio} + ${horizontal}px))`;
}

function Screen({ image }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...screenAttributes(image)}
      alt={image.alt}
      width={image.width ?? undefined}
      height={image.height ?? undefined}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`size-full object-cover object-top transition-opacity duration-300 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

export default function DeviceFrame({ image, className = "" }) {
  const device = FALLBACK_RATIO[image.device] ? image.device : "desktop";
  // Lo schermo prende le proporzioni della schermata, così non viene tagliata
  const ratio =
    image.width && image.height
      ? image.width / image.height
      : FALLBACK_RATIO[device];
  const frameStyle = { width: frameWidth(device, ratio) };
  const screenStyle = { aspectRatio: ratio };

  if (device === "mobile") {
    return (
      <div
        style={frameStyle}
        className={`relative rounded-[2rem] border-[6px] border-[#111] bg-[#111] ${SHADOW} ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-10 h-3.5 w-[30%] -translate-x-1/2 rounded-full bg-[#111]"
        />
        <div
          style={screenStyle}
          className="w-full overflow-hidden rounded-[1.55rem] bg-surface"
        >
          <Screen image={image} />
        </div>
      </div>
    );
  }

  if (device === "tablet") {
    return (
      <div
        style={frameStyle}
        className={`relative rounded-[1.4rem] border-[9px] border-[#111] bg-[#111] ${SHADOW} ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute -top-[6px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#2b2b2b]"
        />
        <div
          style={screenStyle}
          className="w-full overflow-hidden rounded-[0.9rem] bg-surface"
        >
          <Screen image={image} />
        </div>
      </div>
    );
  }

  return (
    <div
      style={frameStyle}
      className={`flex flex-col overflow-hidden rounded-lg border border-line bg-surface ${SHADOW} ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex h-6 shrink-0 items-center gap-1.5 border-b border-line px-2.5"
      >
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="mx-3 h-3.5 flex-1 rounded-full bg-bg" />
      </div>
      <div style={screenStyle} className="w-full bg-bg">
        <Screen image={image} />
      </div>
    </div>
  );
}
