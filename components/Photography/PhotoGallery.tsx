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
};

const breakpointColumns = {
  default: 3,
  768: 2,
  640: 1,
};

export default function PhotoGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(-1);

  if (images.length === 0) {
    return (
      <p className="w-full max-w-5xl mx-auto px-6 pb-16 text-gray-400">
        The gallery isn&apos;t available right now. Please check back soon.
      </p>
    );
  }

  const slides = images.map((image) => ({
    src: image.asset.url,
    alt: image.alt,
    width: image.asset.metadata.dimensions.width,
    height: image.asset.metadata.dimensions.height,
    description: image.caption,
  }));

  return (
    <div className="w-full max-w-5xl mx-auto px-6 pb-16">
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex w-auto gap-4"
        columnClassName="space-y-4"
      >
        {images.map((image, i) => (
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
