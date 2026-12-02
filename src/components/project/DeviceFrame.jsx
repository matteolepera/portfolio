import { useState } from "react";
import { screenAttributes } from "../../lib/images";

const SHADOW = "shadow-[0_18px_40px_rgba(0,0,0,0.45)]";

// Proporzioni di riserva, usate solo se il database non ha le dimensioni
const FALLBACK_RATIO = { desktop: 16 / 10, tablet: 3 / 4, mobile: 9 / 19.5 };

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
  // La cornice prende le proporzioni della schermata, così non viene tagliata
  const aspectRatio =
    image.width && image.height
      ? `${image.width} / ${image.height}`
      : FALLBACK_RATIO[device];

  if (device === "mobile") {
    return (
      <div
        style={{ aspectRatio }}
        className={`relative h-full max-w-full rounded-[2rem] border-[6px] border-[#111] bg-[#111] ${SHADOW} ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-10 h-3.5 w-[30%] -translate-x-1/2 rounded-full bg-[#111]"
        />
        <div className="size-full overflow-hidden rounded-[1.55rem] bg-surface">
          <Screen image={image} />
        </div>
      </div>
    );
  }

  if (device === "tablet") {
    return (
      <div
        style={{ aspectRatio }}
        className={`relative h-full max-w-full rounded-[1.4rem] border-[9px] border-[#111] bg-[#111] ${SHADOW} ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute -top-[6px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#2b2b2b]"
        />
        <div className="size-full overflow-hidden rounded-[0.9rem] bg-surface">
          <Screen image={image} />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ aspectRatio }}
      className={`flex h-full max-w-full flex-col overflow-hidden rounded-lg border border-line bg-surface ${SHADOW} ${className}`}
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
      <div className="min-h-0 flex-1 bg-bg">
        <Screen image={image} />
      </div>
    </div>
  );
}
