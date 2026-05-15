"use client";

import React from "react";
import Container from "../../../Shared/Container/Container";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const features = [
  {
    id: "01",
    title: "Own Every Channel",
    subtitle: "That Drives Growth",
    description:
      "Your audience is everywhere — and so are we. From search to social, we help you take control of every digital touchpoint.",
  },
  {
    id: "02",
    title: "Gain an Unfair",
    subtitle: "Digital Advantage",
    description:
      "Stand out with strategy, creativity, and data intelligence. We don’t just follow trends — we set them.",
  },
  {
    id: "03",
    title: "A Growth Partner",
    subtitle: "You Can Rely On",
    description:
      "At every stage of your journey, we’re your trusted ally — committed, transparent, and results-driven.",
  },
];

export default function WhyChooseUsV2() {
  return (
    <section className="bg-primary py-20 lg:py-32">
      <Container>
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-8 h-[1px] bg-secondary"></span>
            <span className="text-secondary text-xs font-bold tracking-widest uppercase">
              WHY CHOOSE US
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white max-w-2xl leading-tight">
              Everything your brand needs to <br />
              <span className="text-secondary italic">dominate.</span>
            </h2>

            <Link
              href="/about"
              className="group flex items-center space-x-2 text-secondary font-bold tracking-widest uppercase text-xs"
            >
              <span>Learn More about Us</span>
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-primary/40 border border-gray-800/50 p-8 rounded-sm transition-all duration-300 hover:border-secondary/50 hover:shadow-xl hover:shadow-secondary/5"
            >
              <span className="text-secondary text-sm font-bold block mb-6 px-1">
                {feature.id}
              </span>
              <h3 className="text-white text-xl md:text-2xl font-bold mb-4 leading-tight">
                {feature.title} <br />
                {feature.subtitle}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
