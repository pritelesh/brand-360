import React from "react";
import Container from "../../../Shared/Container/Container";
import { FaQuoteLeft } from "react-icons/fa";

const testimonialData = [
  {
    name: "Bianca Buliga",
    role: "Arizona Technology Council",
    message:
      "Our 7-year collaboration with Brand 360 Degree has been remarkable. They spearheaded our website redesign and their SEO services have propelled our business growth significantly.",
    initials: "BB",
    isFeatured: true,
  },
  {
    name: "Kristin Rosa",
    role: "CEO, Sunset Learning Institute",
    message:
      "Very happy with Brand 360 Degree. Great communication and clear reporting of results. Highly recommend.",
    initials: "KR",
    isFeatured: false,
  },
  {
    name: "Rob Felton",
    role: "Founder, Threadbird",
    message:
      "ROI-driven, transparent, and genuinely invested in our success from day one. Delivered beyond expectations.",
    initials: "RF",
    isFeatured: false,
  },
];

const TestimonialCard = ({
  item,
}: {
  item: (typeof testimonialData)[0];
}) => {
  return (
    <div className="group relative bg-white p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
      {/* Decorative Brand Accent */}
      <div className="absolute top-0 right-10 w-12 h-1 bg-[#BFA85F] rounded-b-full transform origin-top scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

      {/* Quote Icon */}
      <div className="mb-8 text-[#BFA85F] opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
        <FaQuoteLeft size={32} />
      </div>

      {/* Quote Text */}
      <p className="font-dm-sans font-normal text-gray-600 text-[15px] md:text-[17px] leading-[1.8] mb-10 flex-grow relative z-10">
        {item.message}
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-4 mt-auto pt-8 border-t border-gray-50">
        {/* Avatar Circle */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#BFA85F] to-[#a38d4a] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:rotate-6 transition-transform duration-500">
          <span className="font-dm-sans font-bold text-[16px] text-white tracking-wider">
            {item.initials}
          </span>
        </div>

        {/* Name & Role */}
        <div className="flex flex-col">
          <h4 className="font-instrument-serif text-[20px] md:text-[22px] text-primary leading-tight group-hover:text-[#BFA85F] transition-colors duration-300">
            {item.name}
          </h4>
          <span className="font-dm-sans font-medium text-[11px] text-gray-400 mt-1 uppercase tracking-[0.15em]">
            {item.role}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function Testimonial() {
  return (
    <section className="bg-[#FAFAFA] py-[80px] md:py-[120px] overflow-hidden">
      <Container className="px-4 md:px-[80px]">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <span className="font-dm-sans font-bold text-[12px] tracking-[0.2em] text-[#BFA85F] uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-instrument-serif font-normal text-[36px] md:text-[56px] leading-[1.1] text-primary">
            What Our <i className="text-[#BFA85F]">Clients</i> Say
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {testimonialData.map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
