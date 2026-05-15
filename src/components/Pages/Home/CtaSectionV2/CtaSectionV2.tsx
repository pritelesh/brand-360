"use client";

import React from "react";
import Container from "../../../Shared/Container/Container";
import Link from "next/link";
import { FiCheck } from "react-icons/fi";

const trustSignals = [
  "Free 30-min audit",
  "No lock-in contracts",
  "Reply within 24 hours",
  "Senior strategist only",
];

export default function CtaSectionV2() {
  return (
    <section className="relative bg-primary py-24 lg:py-40 overflow-hidden">
      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <Container className="relative z-10 text-center">
        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2 mb-8">
            <span className="w-8 h-[1px] bg-secondary"></span>
            <span className="text-secondary text-xs font-bold tracking-widest uppercase">
              LET&apos;S TALK
            </span>
            <span className="w-8 h-[1px] bg-secondary"></span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Let&apos;s Work <br />
            <span className="text-secondary italic">Together.</span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
            Accelerate your online growth and work with a partner who truly
            values your goals and supports your success every step forward.
          </p>

          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-16">
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary/80 text-primary px-10 py-5 rounded-sm font-bold transition-all shadow-xl shadow-secondary/10 text-lg"
            >
              BOOK YOUR STRATEGY CALL
            </Link>
            <Link
              href="mailto:hello@brand360degree.com"
              className="text-white hover:text-secondary transition-colors border-b border-gray-700 hover:border-secondary pb-1 font-medium"
            >
              hello@brand360degree.com
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {trustSignals.map((signal, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <FiCheck className="text-secondary w-5 h-5" />
                <span className="text-gray-400 text-sm font-medium">
                  {signal}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
