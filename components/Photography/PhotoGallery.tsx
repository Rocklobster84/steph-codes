"use client";

import { useState } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { galleryCategories } from "@/constants";

export type GalleryImage = {
  asset: {
    url: string;
    metadata: {
      lqip?: string;
      dimensions: {
        width: number;
        height: number;
      };
    };
  };
  alt?: string;
  caption?: string;
  category?: string;
};

const ALL = "all";

const breakpointColumns = {
  default: 3,
  768: 2,
  640: 1,
};

export default function PhotoGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(-1);
  const [category, setCategory] = useState(ALL);

  if (images.length === 0) {
    return (
      <p className="w-full max-w-5xl mx-auto px-6 pb-16 text-gray-400">
        The gallery isn&apos;t available right now. Please check back soon.
      </p>
    );
  }

  // Only offer categories that have at least one photo.
  const filters = galleryCategories
    .map((c) => ({ ...c, count: images.filter((image) => image.category === c.value).length }))
    .filter((c) => c.count > 0);

  const visibleImages =
    category === ALL ? images : images.filter((image) => image.category === category);

  const selectCategory = (value: string) => {
    setIndex(-1);
    setCategory(value);
  };

  const slides = visibleImages.map((image) => ({
    src: image.asset.url,
    alt: image.alt,
    width: image.asset.metadata.dimensions.width,
    height: image.asset.metadata.dimensions.height,
    description: image.caption,
  }));

  return (
    <div className="w-full max-w-5xl mx-auto px-6 pb-16">
      {filters.length > 0 && (
        <div role="group" aria-label="Filter photos by category" className="mb-6 flex flex-wrap gap-2">
          {[{ title: "All", value: ALL, count: images.length }, ...filters].map((filter) => {
            const active = category === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(filter.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active ? "bg-accent text-black" : "bg-neutral-800 text-white hover:bg-neutral-700"
                }`}
              >
                {filter.title} <span className="opacity-70">({filter.count})</span>
              </button>
            );
          })}
        </div>
      )}

      <Masonry
        breakpointCols={breakpointColumns}
        className="flex w-auto gap-4"
        columnClassName="space-y-4"
      >
        {visibleImages.map((image, i) => (
          <button
            key={image.asset.url}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open larger view: ${image.alt ?? `photo ${i + 1}`}`}
            className="block w-full cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image
              src={image.asset.url}
              alt={image.alt ?? ""}
              width={image.asset.metadata.dimensions.width}
              height={image.asset.metadata.dimensions.height}
              className="w-full h-auto rounded-lg shadow-md"
              placeholder={image.asset.metadata.lqip ? "blur" : "empty"}
              blurDataURL={image.asset.metadata.lqip}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 330px"
            />
          </button>
        ))}
      </Masonry>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Captions, Counter, Zoom]}
      />
    </div>
  );
}
