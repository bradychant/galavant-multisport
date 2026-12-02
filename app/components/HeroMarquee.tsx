"use client";

/**
 * Infinite auto-scrolling photo strip.
 * To add photos: drop image files into /public/photos/slideshow/
 * Supported: jpg, jpeg, png, webp, avif
 */

interface Props {
  images: string[];
}

export default function HeroMarquee({ images }: Props) {
  if (images.length === 0) {
    return (
      <div className="w-full h-[300px] sm:h-[350px] bg-zinc-100 flex items-center justify-center">
        <p className="text-zinc-400 text-xs tracking-widest uppercase">
          Add photos to /public/photos/slideshow/
        </p>
      </div>
    );
  }

  // Render the set twice so the second copy seamlessly follows the first.
  // The animation translates -50% (one full set width) then loops.
  // The images are decorative, so the strip is exposed to assistive tech as
  // a single labelled image and the duplicate copy is hidden entirely.
  const renderSet = (copy: 0 | 1) =>
    images.map((src, i) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={`${copy}-${i}`}
        src={src}
        alt=""
        aria-hidden={copy === 1 ? true : undefined}
        className="h-full w-auto block flex-shrink-0"
        loading={copy === 0 ? "eager" : "lazy"}
        decoding="async"
      />
    ));

  return (
    <div
      className="marquee-container w-full h-[300px] sm:h-[350px] overflow-hidden"
      role="img"
      aria-label="Photos of Galavant adventures"
    >
      <div className="marquee-track flex h-full gap-2 w-max">
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </div>
  );
}
