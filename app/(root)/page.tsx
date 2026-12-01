import { Hero, MyWorkHeading, Experience, About, HireMe } from "@/components";
import ProjectCard, { MyWorkType } from '@/components/ProjectCard';
import { PROJECTS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import Link from "next/link";
import CustomButton from "@/components/CustomButton";

export default async function Home() {

  const { data: projectPosts } = await sanityFetch({ query: PROJECTS_QUERY });

  return (
    <main className="overflow-hidden">
      <Hero />
      <section id="my-work">
      <MyWorkHeading />
        <div className="flex flex-col lg:flex-row gap-8 justify-center items-stretch w-full max-w-5xl px-6 mx-auto">
          {projectPosts?.length > 0 ? (
            projectPosts.map(( projectPost: MyWorkType ) => (
              <ProjectCard key={projectPost?._id} projectPost={projectPost} />
            ))
          ) : (
            <p className="no-results">No projects found</p>
          )}
        </div>
        <div className="flex w-full max-w-5xl px-6 justify-center mx-auto">
          <Link href={`/projects`}>
            <CustomButton
              title="View All Projects"
              btnType="button"
              containerStyles="text-black text-sm font-medium rounded-sm bg-accent min-w-[80px] px-3 py-3 hover:bg-accent-light transition-colors"
            />
          </Link>  
        </div>
      </section>
      <SanityLive />

      <Experience />
      <About />
      <HireMe />
    </main>
  );
}