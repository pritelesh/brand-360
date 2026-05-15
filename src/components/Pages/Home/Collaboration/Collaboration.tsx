import React from "react";
import Link from "next/link";
import Container from "../../../Shared/Container/Container";

const Collaboration = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-[120px]">
      <Container className="flex flex-col items-center text-center">
        {/* Section Tag */}
        <span className="font-dm-sans font-medium text-[11px] tracking-[0.20em] text-[#BFA85F] uppercase mb-6">
          LET&apos;S TALK
        </span>

        {/* Heading (H2) */}
        <h2 className="font-instrument-serif font-normal text-[34px] md:text-[54px] leading-[1.1] text-primary mb-6 max-w-3xl">
          Ready to Build a <br />
          <i className="text-[#BFA85F]">Real Growth Engine?</i>
        </h2>

        {/* Subtext */}
        <p className="font-dm-sans font-light text-[14px] md:text-[16px] leading-[1.75] text-gray-600 max-w-[580px] mb-10">
          Book a free 30-min strategy call. We&apos;ll audit your marketing and tell
          you exactly what we&apos;d do differently. No pitch deck. No obligation.
          Just a straight conversation about growth.
        </p>

        {/* CTA Bar (Buttons) */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
          {/* Primary Button */}
          <Link
            href="/contact"
            className="font-dm-sans font-semibold text-[13px] tracking-[0.10em] text-black bg-[#BFA85F] px-10 py-4 rounded-[4px] uppercase transition hover:bg-[#a68f4d]"
          >
            BOOK YOUR STRATEGY CALL
          </Link>
          
          {/* Secondary Button */}
          <Link
            href="mailto:hello@brand360degree.com"
            className="font-dm-sans font-medium text-[13px] tracking-[0.08em] text-primary border border-primary/20 px-[38px] py-4 rounded-[4px] lowercase transition hover:bg-black/5"
          >
            hello@brand360degree.com
          </Link>
        </div>

        {/* Trust Signals */}
        <div className="flex flex-wrap justify-center gap-[28px]">
          {[
            "Free 30-min audit",
            "No lock-in contracts",
            "Reply within 24 hours",
            "Senior strategist only"
          ].map((signal, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-[#BFA85F] font-bold text-sm">✓</span>
              <span className="font-dm-sans font-light text-[12px] text-gray-500 uppercase tracking-wider">
                {signal}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Collaboration;
