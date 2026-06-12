import { PinCard } from "@/components/pin-card";
import type { Pin } from "@/lib/pins";

type MasonryGridProps = {
  pins: Pin[];
};

export function MasonryGrid({ pins }: MasonryGridProps) {
  return (
    <div
      className="columns-1 [column-gap:8px] sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 [@media(min-width:1920px)]:columns-6"
      id="pins"
    >
      {pins.map((pin, index) => (
        <PinCard index={index} key={pin.id} pin={pin} />
      ))}
    </div>
  );
}
