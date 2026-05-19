"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolcontent = [
  {
    title: "Extensive Music Library",
    description:
      "Explore a rich collection of courses, sheet music, and learning resources for every instrument. From beginner lessons to advanced techniques, everything you need to grow as a musician lives in one organized library.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Extensive Music Library
      </div>
    ),
  },
  {
    title: "Learn at Your Own Pace",
    description:
      "Access lessons anytime, anywhere. Pause, rewind, and revisit concepts whenever you need. Whether you practice daily or weekly, the library adapts to your learning rhythm.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="/linear.webp"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="music learning platform preview"
        />
      </div>
    ),
  },
  {
    title: "Structured Learning Paths",
    description:
      "Follow carefully designed learning paths that guide you from fundamentals to mastery. Each course builds on the last, helping you develop skills with confidence and clarity.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Structured Learning Paths
      </div>
    ),
  },
  {
    title: "Never Run Out of Practice Material",
    description:
      "Stay inspired with continuously updated lessons, exercises, and musical pieces. Our library grows with you, so you’ll always have something new to learn and play.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Endless Practice Material
      </div>
    ),
  },
];

function WhyChooseUs() {
  return (
    <div>
      <StickyScroll content={musicSchoolcontent}></StickyScroll>
    </div>
  )
}

export default WhyChooseUs
