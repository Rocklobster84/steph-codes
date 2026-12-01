"use client";
import { Fragment } from 'react';
import Circle from "./Circle";
import Pillar from "./Pillar";
import ExperienceCard from "./ExperienceCard";
import { events } from "@/constants";
import SectionHeading from "./SectionHeading";

const Experience = () => {

  return (
    <>
    <section id="experience">
      <SectionHeading
        title="Experience"
        subtitle="Career milestones and collaborations that shaped my growth."
        className="mt-16 mb-12"
      />
      


      <div className="flex flex-col gap-y-3 mx-auto w-full my-4 mb-16 md:max-w-3/4">
        <Circle />

          {events.map((event, key) => {
              if (!event) return null;

            return <Fragment key={key}>
              <div className="grid grid-cols-[1fr_auto_1fr] gap-x-2 items-centered mx-auto">
                {event.direction === 'left' ? (
                  <ExperienceCard events={event} />
                ) : (
                  <div></div>
                )}

                <Pillar />

                {event.direction === 'right' ? (
                  <ExperienceCard events={event} />
                ) : (
                  <div></div>
                )}
              </div>
              {key < (events.length -1) && <Circle /> }
            </Fragment>
          })}

        <Circle />
      </div>
    </section>
</>
  );
}

export default Experience;
