import Container from "@/components/Shared/Container/Container";
import Link from "next/link";
import React from "react";

const AboutHero = () => {
  return (
    <section className="bg-white pt-[140px] pb-[100px]">
      <Container className="px-[24px] md:px-[80px]">
        <div className="text-center flex flex-col items-center justify-center">
          {/* Heading (H1) */}
          <h1 className="font-instrument-serif font-normal text-[40px] md:text-[64px] leading-[1.05] tracking-tight text-primary mb-8">
            <span className="block">We Started Because</span>
            <i className="text-[#BFA85F] block italic">We Knew We Could Deliver.</i>
          </h1>

          {/* Subtext Paragraph */}
          <p className="font-dm-sans font-light text-[16px] md:text-[18px] leading-[1.8] text-gray-500 max-w-[800px] mb-12 mx-auto">
            Brand 360 Degree was built on one belief: that great marketing
            should be measurable, honest, and ambitious. Our founder didn&apos;t
            set out to build just another agency — he set out to prove that
            world-class digital results could come from anywhere. Today we serve
            clients across 12+ countries from our base in Dhaka, Bangladesh.
          </p>

          {/* Button Group */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Primary Button */}
            <Link
              href="/contact"
              className="font-dm-sans font-bold text-[14px] tracking-[0.05em] text-white bg-primary px-[40px] py-[18px] rounded-full uppercase shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-[#BFA85F] hover:text-black transition-all duration-500 transform hover:-translate-y-1"
            >
              BOOK A STRATEGY CALL
            </Link>

            {/* Secondary Button */}
            <Link
              href="/services"
              className="font-dm-sans font-medium text-[15px] text-gray-700 flex items-center gap-2 hover:text-[#BFA85F] transition-all duration-300 group"
            >
              Our Services
              <span className="text-[20px] transform group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutHero;
