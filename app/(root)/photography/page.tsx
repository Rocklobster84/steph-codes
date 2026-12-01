import type { Metadata } from "next";
import Intro from "@/components/Photography/Intro";
import PhotoGallery, { GalleryImage } from "@/components/Photography/PhotoGallery";
import SectionHeading from "@/components/SectionHeading";
import { client } from "@/sanity/lib/client";
import { GALLERY_QUERY } from "@/sanity/lib/queries";
import { shuffleArray } from "@/utils";

// Re-fetch the gallery (and reshuffle it) at most every 5 minutes, so Studio edits show up quickly.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Photography | Stephanie Thompson",
  description:
    "Event, portrait, nature, and historic cemetery photography by Stephanie Thompson, from childhood Polaroids to a Nikon D850.",
};

async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    const gallery = await client.fetch<{ images?: GalleryImage[] } | null>(GALLERY_QUERY);
    const images = (gallery?.images ?? []).filter((image) => image?.asset?.url);
    return shuffleArray(images);
  } catch (error) {
    console.error("Failed to load the photo gallery", error);
    return [];
  }
}

export default async function PhotographyPage() {
  const images = await getGalleryImages();

  return (
    <>
      <Intro />
      <SectionHeading
        title="Gallery"
        subtitle="Tap or click any photo to see it full size."
        className="mb-8"
      />
      <PhotoGallery images={images} />
    </>
  );
}
