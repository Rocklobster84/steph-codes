   import { FaEnvelope } from "react-icons/fa"
import SectionHeading from "./SectionHeading";
   
   const HireMe = () => {
     return (
        <section id="contact">
          <SectionHeading
        title="Contact"
        subtitle="Questions, ideas, or just want to say hi? Drop me a line!"
        className="mt-14"
      />
          <div className="w-full max-w-5xl mx-auto px-6 mb-14">

            <div className="pt-8">
              <a
                href="mailto:steph@stephcodes.dev"
                className="inline-flex items-center gap-3 rounded-md bg-accent px-6 py-3 text-lg font-medium text-black transition-colors hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FaEnvelope aria-hidden="true" />
                steph@stephcodes.dev
              </a>
            </div>
        </div>
    </section>
  )
}

export default HireMe
   