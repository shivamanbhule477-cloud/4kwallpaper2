import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopNav } from "@/components/top-nav";
import { getPinById, pins } from "@/lib/pins";

type PinPageProps = {
  params: {
    id: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return pins.map((pin) => ({
    id: pin.id
  }));
}

export function generateMetadata({ params }: PinPageProps): Metadata {
  const pin = getPinById(params.id);

  if (!pin) {
    return {
      title: "Pin not found"
    };
  }

  const imageHeight = Math.round(1200 / pin.aspectRatio);

  return {
    title: pin.title,
    description: pin.description,
    openGraph: {
      title: pin.title,
      description: pin.description,
      type: "article",
      images: [
        {
          url: pin.imageUrl,
          width: 1200,
          height: imageHeight,
          alt: pin.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: pin.title,
      description: pin.description,
      images: [pin.imageUrl]
    }
  };
}

export default function PinDetailPage({ params }: PinPageProps) {
  const pin = getPinById(params.id);

  if (!pin) {
    notFound();
  }

  const width = 1200;
  const height = Math.round(width / pin.aspectRatio);

  return (
    <>
      <TopNav />
      <main className="bg-surface-soft px-lg py-xl sm:px-xl lg:px-xxl">
        <article className="mx-auto grid max-w-[1120px] gap-xxl lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="overflow-hidden rounded-lg bg-surface-card">
            <Image
              alt={pin.title}
              className="h-auto w-full object-cover"
              height={height}
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              src={pin.imageUrl}
              width={width}
            />
          </div>

          <div className="flex flex-col justify-center">
            <Link
              className="mb-xl inline-flex w-fit rounded-md bg-secondary-bg px-lg py-md text-button-md text-on-secondary focus-ring"
              href="/"
            >
              Back to grid
            </Link>
            <p className="mb-sm text-body-sm-strong text-mute">
              {pin.category}
            </p>
            <h1 className="text-heading-xl tracking-[-1.2px] text-ink">
              {pin.title}
            </h1>
            <p className="mt-lg text-body-md text-body">{pin.description}</p>
            <div className="mt-xl flex items-center gap-md">
              <Image
                alt={`${pin.author} avatar`}
                className="rounded-full"
                height={40}
                src={pin.avatarUrl}
                width={40}
              />
              <div>
                <p className="text-body-sm-strong text-ink">{pin.author}</p>
                <p className="text-caption-sm text-mute">Curated pin</p>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
