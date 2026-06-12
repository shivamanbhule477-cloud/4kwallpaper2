import Image from "next/image";
import Link from "next/link";
import type { Pin } from "@/lib/pins";

type PinCardProps = {
  index: number;
  pin: Pin;
};

export function PinCard({ index, pin }: PinCardProps) {
  const width = 900;
  const height = Math.round(width / pin.aspectRatio);
  const imageLoadingProps =
    index < 4 ? { priority: true } : { loading: "lazy" as const };

  return (
    <article className="mb-sm break-inside-avoid overflow-hidden rounded-md bg-surface-card">
      <Link
        aria-label={`Open pin: ${pin.title}`}
        className="focus-ring group relative block overflow-hidden rounded-md"
        href={`/pins/${pin.id}`}
      >
        <Image
          alt={pin.title}
          className="h-auto w-full object-cover"
          height={height}
          sizes="(min-width: 1920px) 16vw, (min-width: 1536px) 20vw, (min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={pin.imageUrl}
          width={width}
          {...imageLoadingProps}
        />
        <span className="absolute bottom-lg left-lg max-w-[calc(100%-32px)] rounded-full bg-canvas px-md py-xs text-button-sm text-ink">
          {pin.category}
        </span>
      </Link>
    </article>
  );
}
