"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Container from "@/components/Shared/Container/Container";

export default function HeroSectionV2() {
  return (
    <section className="relative w-full bg-primary text-white overflow-hidden py-20 lg:py-32">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 19, 87, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(12, 19, 87, 0.4) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Radial Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col space-y-8">
            <div className="inline-flex items-center space-x-2 border border-primary/30 bg-primary/5 px-4 py-2 rounded-md w-fit">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span className="text-primary text-xs font-syne font-extrabold tracking-widest uppercase">
                PERFORMANCE MARKETING AGENCY
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-instrument-serif leading-tight tracking-tight">
              Need Predictable <br />
              <span className="text-primary italic">Growth?</span>
            </h1>

            <p className="text-gray-400 text-lg max-w-xl leading-relaxed font-dm-sans font-light">
              We&apos;re a full-funnel Performance-Driven marketing agency that
              helps ambitious brands reach their growth goals.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/contact"
                className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-sm font-dm-sans font-semibold transition-all shadow-lg shadow-primary/10"
              >
                GET A PROPOSAL
              </Link>
              <Link
                href="/about"
                className="flex items-center space-x-2 border border-gray-700 hover:border-gray-500 px-8 py-4 rounded-sm font-dm-sans font-semibold transition-all group"
              >
                <span className="text-gray-300">Learn More</span>
                <FiArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Content - Stat Cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Card 1 */}
            <div className="absolute top-0 right-10 bg-primary border border-gray-800 p-8 rounded-xl shadow-2xl w-[320px] transform hover:-translate-y-2 transition-transform duration-500">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-4">
                TOTAL REVENUE
              </p>
              <h2 className="text-primary text-5xl font-syne font-extrabold mb-2">
                $2,000,000
              </h2>
              <p className="text-gray-400 text-sm">Generated for our clients</p>
            </div>

            {/* Card 2 */}
            <div className="absolute top-1/3 left-0 bg-primary border border-gray-800 p-8 rounded-xl shadow-2xl w-[320px] transform hover:-translate-y-2 transition-transform duration-500 z-20">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-4">
                QUALIFIED LEADS
              </p>
              <h2 className="text-primary text-5xl font-syne font-extrabold mb-2">
                4,372+
              </h2>
              <p className="text-gray-400 text-sm">
                Delivered across industries
              </p>
            </div>

            {/* Card 3 */}
            <div className="absolute bottom-0 right-0 bg-primary border border-gray-800 p-8 rounded-xl shadow-2xl w-[320px] transform hover:-translate-y-2 transition-transform duration-500 z-10">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-4">
                GLOBAL REACH
              </p>
              <h2 className="text-primary text-5xl font-syne font-extrabold mb-2">
                12+
              </h2>
              <p className="text-gray-400 text-sm">
                Countries served worldwide
              </p>
            </div>
          </div>

          {/* Mobile Stat Cards (List) */}
          <div className="grid grid-cols-1 gap-6 lg:hidden pt-12">
            <div className="bg-primary border border-gray-800 p-6 rounded-xl">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-2">
                TOTAL REVENUE
              </p>
              <h2 className="text-primary text-4xl font-syne font-extrabold">
                $2,000,000
              </h2>
              <p className="text-gray-400 text-sm">Generated for our clients</p>
            </div>
            <div className="bg-primary border border-gray-800 p-6 rounded-xl">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-2">
                QUALIFIED LEADS
              </p>
              <h2 className="text-primary text-4xl font-syne font-extrabold">
                4,372+
              </h2>
              <p className="text-gray-400 text-sm">
                Delivered across industries
              </p>
            </div>
            <div className="bg-primary border border-gray-800 p-6 rounded-xl">
              <p className="text-gray-500 text-xs font-syne font-extrabold tracking-widest uppercase mb-2">
                GLOBAL REACH
              </p>
              <h2 className="text-primary text-4xl font-syne font-extrabold">
                12+
              </h2>
              <p className="text-gray-400 text-sm">
                Countries served worldwide
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
