import Link from "next/link";
import { Project, User } from "../sanity.types";

export type MyWorkType = Omit<Project, "user"> & { user?: User };

const ProjectCard = ({ projectPost }: { projectPost: MyWorkType }) => {
  const { _id, description, image, title, button2, button2Link } = projectPost;

  return (
    <div className="py-4 flex justify-center">
      <div className="w-full max-w-sm bg-accent rounded-lg border border-gray-200 shadow-md">
        <div className="flex flex-col items-center pt-4 pb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={title} className="object-contain w-full h-auto aspect-[2.1]" />
          <h3 className="mb-1 px-4 pt-4 text-center text-xl font-medium text-neutral-900">
            {title}
          </h3>
          <span className="px-4 text-center text-sm text-neutral-900">
            {description}
          </span>
          <div className="flex mt-4 space-x-3 md:mt-6">
            <Link
              href={`/project/${_id}`}
              className="inline-flex items-center py-2 px-4 text-sm md:text-xs font-medium text-center text-white! bg-neutral-900 rounded-lg hover:bg-black focus:ring-4 focus:outline-none focus:ring-white/40"
            >
              Details
            </Link>
            {button2Link && (
              <a
                href={button2Link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center py-2 px-4 text-sm md:text-xs font-medium text-center text-neutral-900 bg-white rounded-lg border border-gray-300 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-white/40"
              >
                {button2}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
