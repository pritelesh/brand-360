import React from "react";
import Container from "../../../Shared/Container/Container";

const results = [
  {
    category: "REAL ESTATE — USA",
    title: "Multi-Location Brokerage",
    description:
      "Achieved in just 2 years for a leading cloud software company, transforming their market presence through rebuilt digital acquisition.",
    tags: ["SEO", "LinkedIn", "Content"],
    metrics: [
      { value: "$22M", label: "Pipeline" },
      { value: "340%", label: "Leads" },
      { value: "$18", label: "CPL" },
    ],
  },
  {
    category: "B2B SAAS — CLOUD",
    title: "$22M Revenue Growth",
    description:
      "Boosted organic revenue for a renowned sporting goods company, solidifying their position as an industry leader through buyer-intent search rankings.",
    tags: ["SEO", "Content Marketing", "Organic Search"],
    metrics: [
      { value: "$22M", label: "Revenue Growth" },
      { value: "312%", label: "More leads" },
      { value: "2yr", label: "Engagement" },
    ],
  },
];

export default function RealWorldResultsV2() {
  return (
    <section className="bg-white py-[48px] md:py-[80px]">
      <Container className="px-4 md:px-[80px]">

        {/* Section Header */}
        <div className="mb-12">
          <h2 className="font-instrument-serif font-normal text-[30px] md:text-[48px] leading-[1.1] text-primary mb-4">
            Real World <i className="text-[#BFA85F]">Results</i>
          </h2>
          <p className="font-dm-sans font-light text-[16px] leading-[1.7] text-gray-600 max-w-[500px]">
            Measurable impact through customized, data-driven marketing
            strategies that turn budget into business-defining results.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {results.map((result, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E6E6E6] rounded-[8px] p-[32px] flex flex-col h-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Industry Label */}
              <div className="font-dm-sans font-bold text-[10px] tracking-[0.18em] text-[#BFA85F] uppercase mb-4">
                {result.category}
              </div>

              {/* Card Title */}
              <h3 className="font-instrument-serif font-normal text-[20px] leading-[1.2] text-primary mb-[10px]">
                {result.title}
              </h3>

              {/* Description */}
              <p className="font-dm-sans font-light text-[13px] leading-[1.65] text-gray-600 mb-[16px]">
                {result.description}
              </p>

              {/* Service Tags */}
              <div className="flex flex-wrap gap-2 mb-[32px]">
                {result.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-dm-sans font-normal text-[10px] tracking-[0.08em] px-[10px] py-[4px] border border-[#E6E6E6] rounded-full uppercase text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Metrics Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#F1F1F1] mt-auto">
                {result.metrics.map((metric, mIdx) => (
                  <div key={mIdx}>
                    <div className="font-syne font-extrabold text-[26px] leading-[1] text-[#BFA85F] mb-1">
                      {metric.value}
                    </div>
                    <div className="font-dm-sans font-light text-[10px] leading-[1.4] text-gray-400 uppercase tracking-wider">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
