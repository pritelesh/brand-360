"use client";

import React from "react";
import Container from "../../../Shared/Container/Container";
import Link from "next/link";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Bianca Buliga",
    company: "Arizona Technology Council",
    initials: "BB",
    message:
      '"Our 7-year collaboration with Brand 360 Degree has been remarkable. They spearheaded our website redesign and their SEO services have propelled our business growth significantly. Their dedicated account managers have been a pleasure to work with, showcasing their expertise."',
    link: "#",
  },
  {
    name: "Dee Hall",
    company: "ZAYO",
    initials: "DH",
    message:
      '"Absolutely outstanding support and strategy! The team brought our vision to life in ways we couldn\'t imagine. Highly recommend!"',
    link: "#",
  },
  {
    name: "Kristin Rosa",
    company: "Sunset Learning Institute",
    initials: "KR",
    message:
      '"Very happy with Brand 360 Degree. Great communication and clear reporting of results. Highly recommend."',
    link: "#",
  },
  {
    name: "Rob Felton",
    company: "Threadbird",
    initials: "RF",
    message:
      '"ROI-driven, transparent, and genuinely invested in our success from day one. Delivered beyond expectations."',
    link: "#",
  },
];

export default function TestimonialV2() {
  return (
    <section className="bg-primary py-20 lg:py-32">
      <Container>
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-8 h-[1px] bg-secondary"></span>
            <span className="text-secondary text-xs font-bold tracking-widest uppercase">
              CLIENT VOICES
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white max-w-2xl leading-tight">
            What our clients{" "}
            <span className="text-secondary italic">actually say.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="group relative bg-primary/40 border border-gray-800/50 rounded-lg p-8 transition-all duration-300 flex flex-col justify-between hover:border-secondary/50 hover:shadow-lg hover:shadow-secondary/5"
            >
              <FaQuoteLeft className="absolute top-4 right-8 text-secondary/0 group-hover:text-secondary/20 text-6xl pointer-events-none transition-all duration-300" />

              <div>
                <p className="text-gray-400 text-base leading-relaxed mb-6 italic">
                  {t.message}
                </p>

                {t.link && (
                  <Link
                    href={t.link}
                    className="text-secondary text-xs font-bold tracking-widest uppercase hover:underline mb-10 block"
                  >
                    Read More
                  </Link>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-lg">
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
