import ScrollReveal from "./ScrollReveal"
import unadatLogo from "../assets/unadat.jpeg"
import roboticsLogo from "../assets/taehs.jpeg"

function Experience() {
  return (
    <section id="experience" className="px-8 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <ScrollReveal>
          <h2 className="text-4xl font-bold md:text-5xl">
            Experience
          </h2>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative mt-16">

          {/* Vertical Line */}
          <div className="absolute left-3 top-0 h-full w-px bg-white md:left-5"></div>

          <div className="space-y-12">

            {/* Unadat */}
            <ScrollReveal delay={0.1}>
              <div className="relative pl-12 md:pl-16">

                {/* Timeline Dot */}
                <div className="absolute left-[7px] top-10 h-3 w-3 rounded-full bg-sky-400 ring-4 ring-black md:left-[15px]"></div>

                <div className="rounded-3xl border border-gray-700 bg-zinc-900/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-gray-600 md:p-10">

                  {/* Company Header */}
                  <div className="flex items-start gap-4">

                    <img
                      src={unadatLogo}
                      alt="Unadat logo"
                      className="h-14 w-14 shrink-0 rounded-full border border-gray-700 bg-white object-contain p-1 md:h-16 md:w-16"
                    />

                    <div>
                      <h3 className="text-2xl font-bold md:text-3xl">
                        Unadat
                      </h3>

                      <p className="mt-3 text-xl font-semibold text-sky-400">
                        Software Engineer Intern
                      </p>

                      <p className="mt-2 italic text-gray-400">
                        February 2025 - May 2025 · New York, NY
                      </p>
                    </div>

                  </div>

                  {/* Experience Details */}
                  <ul className="mt-6 space-y-4 leading-7 text-gray-300">

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Led a 7-member Agile Scrum team across engineering and product, facilitating sprint ceremonies and maintaining 90%+ sprint task completion.
                      </span>
                    </li>

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Built a JavaScript/PHP insurance estimator using 9 customer factors, reducing quote generation time from approximately 5 minutes to under 30 seconds.
                      </span>
                    </li>

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Developed a guided recommendation flow that analyzed 5+ user inputs to generate 3 tailored insurance coverage tiers and cost-saving recommendations.
                      </span>
                    </li>

                  </ul>

                </div>
              </div>
            </ScrollReveal>

            {/* FIRST TAEHS Robotics */}
            <ScrollReveal delay={0.2}>
              <div className="relative pl-12 md:pl-16">

                {/* Timeline Dot */}
                <div className="absolute left-[7px] top-10 h-3 w-3 rounded-full bg-sky-400 ring-4 ring-black md:left-[15px]"></div>

                <div className="rounded-3xl border border-gray-700 bg-zinc-900/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-gray-600 md:p-10">

                  {/* Organization Header */}
                  <div className="flex items-start gap-4">

                    <img
                      src={roboticsLogo}
                      alt="FIRST TAEHS Robotics logo"
                      className="h-14 w-14 shrink-0 rounded-full border border-gray-700 bg-white object-contain p-1 md:h-16 md:w-16"
                    />

                    <div>
                      <h3 className="text-2xl font-bold md:text-3xl">
                        FIRST TAEHS Robotics
                      </h3>

                      <p className="mt-3 text-xl font-semibold text-sky-400">
                        Software Engineer
                      </p>

                      <p className="mt-2 italic text-gray-400">
                        September 2021 - June 2023 · Jamaica, NY
                      </p>
                    </div>

                  </div>

                  {/* Experience Details */}
                  <ul className="mt-6 space-y-4 leading-7 text-gray-300">

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Led 10 student engineers across software, mechanical, and electrical systems; coordinated implementation and mentored incoming team members.
                      </span>
                    </li>

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Programmed a Java/LabVIEW-controlled pneumatic crane and claw, optimizing motor logic to improve robot movement speed by 200%.
                      </span>
                    </li>

                    <li className="flex gap-3">
                      <span className="text-sky-400">•</span>

                      <span>
                        Developed a pneumatic load-sequencing algorithm that reduced battery consumption by 47% during competition.
                      </span>
                    </li>

                  </ul>

                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience