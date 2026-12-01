import Link from "next/link";

const benefits = [
  {
    title: "Skill Library",
    image: "/images/homepage/books.gif",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tilt: "md:-rotate-6",
    motion: "motion-card-left",
  },
  {
    title: "Secure Testing",
    image: "/images/homepage/guard.gif",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers, including biometric verification, and periodically validated throughout the test.",
    tilt: "md:rotate-0",
    motion: "motion-card-center",
  },
  {
    title: "Flexible Pricing",
    image: "/images/homepage/dollar.gif",
    description:
      "Our pricing model scales with your needs. Pay only for what you use with our credit-based system, with enterprise plans available for larger organizations.",
    tilt: "md:rotate-6",
    motion: "motion-card-right",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 text-white md:py-20">
      <div className="absolute inset-0 -z-10 bg-[#073a78]" aria-hidden="true">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="absolute inset-x-0 top-0 h-1/2 w-full object-cover opacity-70"
        />
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="absolute inset-x-0 bottom-0 h-1/2 w-full rotate-180 object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#052b5b]/35 via-[#073a78]/70 to-[#052b5b]/60" />
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="absolute left-1/2 top-1/2 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 opacity-20"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Why Choose Skill<span className="text-[#f73e5d]">Kwiz</span>?
        </h2>
        <p className="mx-auto mb-10 mt-3 max-w-3xl text-center text-sm text-white/90 sm:mb-14 sm:text-base">
          Discover our unique value propositions designed to enhance your recruitment strategy and experience the difference SkillKwiz can make in your organization.
        </p>

        <div className="grid items-stretch gap-6 md:grid-cols-3 md:gap-5">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className={`motion-card ${benefit.motion} rounded-2xl bg-white p-6 text-[#24364b] shadow-xl transition duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:animate-none motion-reduce:transition-none ${benefit.tilt}`}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#e6f2ff]">
                <img
                  src={benefit.image}
                  alt=""
                  className="h-16 w-16 object-cover"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">
                {benefit.title}
              </h3>
              <p className="text-center text-sm leading-relaxed text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>

        <div className="relative z-10 mt-12 text-center md:mt-16">
          <h3 className="mb-3 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-7 max-w-2xl text-sm text-white/90 sm:text-base">
            Take the first step towards transforming your hiring process with a platform built around verified skills.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-semibold text-black transition-colors hover:bg-[#ffe16b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
