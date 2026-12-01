"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

const AUTOPLAY_DELAY = 5000;

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(nextSlide, AUTOPLAY_DELAY);
    return () => window.clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <div className="mx-auto max-w-7xl px-6">
      <div
        className="relative overflow-hidden rounded-xl bg-slate-900 shadow-lg ring-1 ring-slate-200"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="SkillKwiz highlights"
      >
        <div className="relative h-[360px] w-full sm:h-[390px] md:h-[420px]">
          {slides.map((slide, index) => {
            // Keep the slides on both sides of the active slide in the track so
            // wrapping from the final slide to the first is a short animation.
            let offset = index - currentSlide;
            if (offset > slides.length / 2) offset -= slides.length;
            if (offset < -slides.length / 2) offset += slides.length;
            const isActive = index === currentSlide;

            return (
              <div
                key={slide.title}
                aria-hidden={!isActive}
                className="absolute inset-0 h-full w-full transition-[transform,opacity] duration-700 ease-in-out motion-reduce:transition-none"
                style={{
                  transform: `translateX(${offset * 100}%)`,
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <div className="absolute inset-0">
                  <Image
                    src={slide.backgroundImage}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#001b45]/80 via-[#003b78]/60 to-[#001b45]/55" />
                </div>

                <div className="relative z-10 flex h-full flex-col items-center justify-center px-12 pb-12 text-center sm:px-16">
                  <div className="mb-7 flex flex-wrap items-center justify-center gap-2 sm:gap-4" aria-hidden="true">
                    {slide.letters.map((letter, letterIndex) => (
                      <div
                        key={`${letter}-${letterIndex}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0877d1] text-xl font-bold text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:h-14 sm:w-14 sm:text-2xl"
                        style={{ transitionDelay: `${letterIndex * 35}ms` }}
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="max-w-xl text-sm text-white/95 sm:text-base">
                    {slide.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:p-3"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d] sm:h-6 sm:w-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:p-3"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d] sm:h-6 sm:w-6" />
        </button>

        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${
                index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-white/80 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
