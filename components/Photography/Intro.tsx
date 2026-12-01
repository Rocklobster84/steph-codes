"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";

type IntroPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: ReactNode;
};

const childhoodPhotos: IntroPhoto[] = [
  {
    src: "/8240.jpg",
    width: 800,
    height: 544,
    alt: "One of the first photos I took of my mom and dad.",
    title: "One of the first photos I took.",
    caption: "One of the first photos I took. According to my mom, I was 4 years old.",
  },
  {
    src: "/8235.jpg",
    width: 800,
    height: 957,
    alt: "The first photo I remember taking with a Polaroid OneStep.",
    title: "First photo I remember taking.",
    caption: (
      <>
        This is the first photo I <i>remember</i> taking. I would have been 5 at this time.
      </>
    ),
  },
  {
    src: "/8240-2.jpg",
    width: 800,
    height: 544,
    alt: "Likely the first photo I ever took. My mom and dad in front of his boat.",
    title: "I was always taking photos.",
    caption: "I was allegedly always asking to take photos. I was either 3 or 4 when I took this one.",
  },
];

const highSchoolPhotos: IntroPhoto[] = [
  {
    src: "/Photo_2024-07-31_170352-2.jpg",
    width: 800,
    height: 533,
    alt: "Photo of a headstone from Johnson Station Cemetery in Arlington, Texas. Reads Lee & Kate McFadin. Born & Died Dec 15, 1912.",
    title: "Johnson Station Cemetery",
    caption:
      "I find old cemeteries fascinating for some reason. This headstone was for twins who died at birth in Johnson Station Cemetery in Arlington, Texas. Shot in late 2000.",
  },
  {
    src: "/Photo_2024-07-31_170000-2.jpg",
    width: 800,
    height: 542,
    alt: "Photograph of a jungle display from James Bowie High School in Arlington, Texas. Taken in late 2000.",
    title: "Photograph of a jungle display",
    caption:
      "I wish I could remember what this display was about. James Bowie High School, Arlington, TX. Late 2000.",
  },
  {
    src: "/Photo_2024-07-31_170233-2.jpg",
    width: 800,
    height: 536,
    alt: "A photo of a large grey and white cat taken in late 2000.",
    title: "Large Cat",
    caption: "This beast of a cat lived in our backyard and didn't mind the clicking of the camera. Late 2000.",
  },
  {
    src: "/Photo_2024-07-31_165624-2.jpg",
    width: 545,
    height: 800,
    alt: "Papier-mâché monkey photographed at James Bowie High School. Arlington, Texas late 2000.",
    title: "Jungle display James Bowie High School",
    caption: "Another member of a forgotten display at James Bowie High School. Late 2000.",
  },
  {
    src: "/negatives.jpg",
    width: 545,
    height: 800,
    alt: "Film negatives I still have, some on infrared film.",
    title: "Film Negatives",
    caption: "I still have some of my negatives. Many of these were infrared film. Late 2000 to early 2001.",
  },
];

const allPhotos = [...childhoodPhotos, ...highSchoolPhotos];

const PhotoFigure = ({ photo, onOpen }: { photo: IntroPhoto; onOpen: () => void }) => (
  <figure className="w-full sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.667rem)]">
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open larger view: ${photo.alt}`}
      className="block w-full cursor-zoom-in rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="w-full h-auto"
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 330px"
      />
    </button>
    <figcaption className="mt-2 text-sm">{photo.caption}</figcaption>
  </figure>
);

const Intro = () => {
  const [index, setIndex] = useState(-1);

  const slides = allPhotos.map((photo) => ({
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    title: photo.title,
  }));

  return (
    <>
      <section className="bg-accent !min-h-[230px] w-full py-10">
        <p className="tag text-center mx-auto w-40">Photography</p>
        <div className="flex justify-center">
          <h1 className="heading mx-auto">Sometimes I take photos</h1>
        </div>
        <p className="sub-heading text-center mx-auto !max-w-5xl">
          Photography&rsquo;s been a passion of mine forever. Besides shooting events and portraits, I love getting out in nature to see what I can capture. I&rsquo;m also really into photographing old cemeteries—there&rsquo;s so much history behind each monument, and I want to document as many hidden gems as I can.
        </p>
      </section>

      <div className="w-full max-w-5xl px-6 mx-auto pt-10 pb-10">
        <p>
          According to my mom, I started asking to take photos when I was either 3 or 4. <i>My</i> earliest memory was of my mom trusting me with her Polaroid OneStep. I was 5 years old and managed to prove that I was capable of keeping my subject in frame. From that day forward I became the friend that could be relied on to take pictures of every event.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          {childhoodPhotos.map((photo, i) => (
            <PhotoFigure key={photo.src} photo={photo} onOpen={() => setIndex(i)} />
          ))}
        </div>

        <p className="pt-4">
          During my high school years I had the opportunity to take a photography class through school. There I learned how to develop film and make my own prints, learned to use a camera that wasn&apos;t a point-and-shoot (even if it had been through the hands of hundreds of other kids), and experimented with infrared film. My interest in photographing old cemeteries started here.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          {highSchoolPhotos.map((photo, i) => (
            <PhotoFigure
              key={photo.src}
              photo={photo}
              onOpen={() => setIndex(childhoodPhotos.length + i)}
            />
          ))}
        </div>

        <p className="pt-4">
          My first DSLR was a Canon Rebel T3; I shot a wedding on that small but mighty thing. The next, a Nikon D3500. A couple of years back I took a Sony RX100 Mark IV to Costa Rica and was very impressed with the quality. I&apos;ve even used a Hasselblad True Zoom with a Motorola that produced some impressive shots. Nowadays you can find me toting around a Nikon D850 with all the fixings. I love exploring new places and looking for the art around me. Sometimes it&apos;s in nature, others right in my backyard. Currently, I am working on learning astrophotography so stay tuned for that.
        </p>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Captions, Zoom]}
      />
    </>
  );
};

export default Intro;
