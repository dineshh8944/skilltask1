"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#062b60] pt-24 text-white md:min-h-[690px]">
        <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/images/homepage/Frame 7.png">
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#001b45]/90 via-[#003b78]/70 to-[#003b78]/35" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2">
          <div className="max-w-2xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#f6c648]">SkillKwiz</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">The World’s Largest Skill Assessment Library</h1>
            <p className="mb-8 max-w-xl text-lg text-white/90">Assessments in secure centers. Verified skills. Simplified hiring.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services" className="rounded-full bg-[#f73e5d] px-8 py-3 font-semibold text-white transition hover:bg-[#e52e4d]">Get Started</Link>
              <a href="/downloads/sample-assessment-report.pdf" download className="rounded-full border border-white/80 px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-[#00418d]">Download Sample Report</a>
            </div>
          </div>
          <div className="flex justify-center">
            <Image src="/images/homepage/home_globe.gif" alt="SkillKwiz assessment platform globe" width={560} height={420} priority className="h-auto w-full max-w-lg object-contain drop-shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4">
          <LetterCarousel />
        </div>
      </section>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />

      <section className="bg-slate-50 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold text-[#00418d]">Discover SkillKwiz</h2>
            <p className="mt-2 text-gray-600">See how secure skill assessment supports better hiring decisions.</p>
          </div>
          <video className="mx-auto aspect-video w-full max-w-5xl rounded-xl bg-black object-cover shadow-xl" controls preload="none" poster="/images/aboutpage/about_video.png">
            <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      <LoginSection />
    </main>
  );
}
