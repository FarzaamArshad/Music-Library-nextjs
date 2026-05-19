
"use client";

import React from "react";
import { DotBackground } from "./ui/DotBackgroundDemo";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

const testimonials = [
  {
    quote:
      "The music library helped me go from basic chords to confidently playing full songs. The lessons are structured, clear, and easy to follow.",
    name: "Alex Johnson",
    title: "Guitar Student",
  },
  {
    quote:
      "I love how everything is organized in one place. From sheet music to practice exercises, it feels like a real digital music school.",
    name: "Sophia Martinez",
    title: "Piano Learner",
  },
  {
    quote:
      "As a beginner, I was overwhelmed at first. This library made learning music feel simple, enjoyable, and motivating.",
    name: "Daniel Kim",
    title: "Beginner Musician",
  },
  {
    quote:
      "The variety of instruments and lessons keeps me inspired. There is always something new to learn and practice.",
    name: "Emily Parker",
    title: "Multi-Instrument Student",
  },
  {
    quote:
      "This platform feels like having a personal music tutor available anytime. I have improved faster than I ever expected.",
    name: "Michael Brown",
    title: "Music School Member",
  },
];



function TestimonialCards() {
  return (
    <>
     <DotBackground className="h-[40rem] flex-col overflow-hidden">
      <h2 className="text-3xl font-bold text-center mb-8 text-neutral-800 dark:text-neutral-200">
        Hear our Harmony: Voices of Success
      </h2>

      <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
          <InfiniteMovingCards items={testimonials} direction="right" speed="fast" />
        </div>
      </div>
    </DotBackground>
   
      </>
  )
}

export default TestimonialCards
