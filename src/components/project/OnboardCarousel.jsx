import { useEffect } from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import DeviceFrame from "./DeviceFrame";
import useCarousel from "../../hooks/useCarousel";
import { preloadImage, screenAttributes } from "../../lib/images";

const LABEL = "font-semibold tracking-[0.08em] uppercase [font-stretch:75%]";

export default function OnboardCarousel({ images, projectName }) {
  const { index, count, next, prev, goTo, bind } = useCarousel(images.length);
  const upcoming = count > 1 ? images[(index + 1) % count] : null;

  // La schermata successiva è già scaricata quando si cambia
  useEffect(() => {
    if (upcoming) preloadImage(screenAttributes(upcoming));
  }, [upcoming]);

  if (count === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl border border-line bg-surface">
        <span className={`${LABEL} text-[11px] text-muted`}>
          [Screenshot in arrivo]
        </span>
      </div>
    );
  }

  const current = images[index];

  return (
    <section
      aria-roledescription="carosello"
      aria-label={`Schermate di ${projectName}`}
      tabIndex={0}
      {...bind}
      className="overflow-hidden rounded-2xl border border-line bg-surface outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div className="relative flex aspect-video items-center justify-center [container-type:size] bg-bg px-4 pt-11 pb-4 md:px-8 md:pt-14 md:pb-8">
        <DeviceFrame
          key={current.src}
          image={current}
          className="animate-panel-in motion-reduce:animate-none"
        />

        <span
          aria-live="polite"
          className={`${LABEL} absolute top-3 left-3 bg-accent px-1.5 py-0.5 text-[11px] text-on-accent`}
        >
          Onboard · camera {index + 1}/{count}
        </span>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Schermata precedente"
              className="absolute top-1/2 left-3 hidden size-10 md:flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur transition-colors hover:border-accent"
            >
              <IconChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Schermata successiva"
              className="absolute top-1/2 right-3 hidden size-10 md:flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur transition-colors hover:border-accent"
            >
              <IconChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <>
          <div className="flex items-center gap-3 px-3 py-2.5 md:hidden">
            <span
              className={`${LABEL} min-w-0 flex-1 truncate text-[11px] text-ink`}
            >
              {current.label}
            </span>
            <div className="flex w-28 gap-1">
              {images.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goTo(imageIndex)}
                  aria-label={`Camera ${imageIndex + 1}: ${image.label}`}
                  aria-current={imageIndex === index ? "true" : undefined}
                  className="flex h-6 flex-1 cursor-pointer items-center"
                >
                  <span
                    className={`h-1 w-full rounded-full transition-colors duration-300 ${
                      imageIndex === index ? "bg-accent" : "bg-line"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="hidden grid-cols-[repeat(auto-fit,minmax(88px,1fr))] md:grid gap-1.5 p-2">
            {images.map((image, imageIndex) => {
              const active = imageIndex === index;

              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goTo(imageIndex)}
                  aria-label={`Camera ${imageIndex + 1}: ${image.label}`}
                  aria-current={active ? "true" : undefined}
                  className={`${LABEL} cursor-pointer rounded-lg px-2 py-2 text-[10px] transition-colors ${
                    active
                      ? "border-2 border-accent text-ink"
                      : "border border-line text-muted hover:text-ink"
                  }`}
                >
                  Cam {imageIndex + 1} · {image.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
