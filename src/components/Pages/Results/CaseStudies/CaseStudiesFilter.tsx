"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface ICaseStudyDisplay {
  _id: string;
  title: string;
  company: string;
  categoryName: string;
  challenge: string;
  solution: string;
  results: string[];
  banner: string;
  slug: string;
}

interface CaseStudiesFilterProps {
  caseStudies: ICaseStudyDisplay[];
}

const CaseStudiesFilter: React.FC<CaseStudiesFilterProps> = ({ caseStudies }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Real Estate", "E-commerce", "Lead Gen"];

  const filteredStudies =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((study) => study.categoryName === activeFilter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 rounded-full text-[13px] transition-all duration-300 font-dm-sans ${
              activeFilter === filter
                ? "bg-[#BFA85F] text-black font-semibold"
                : "border border-gray-200 text-gray-400 font-light hover:border-gray-400 hover:text-gray-900"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-12">
        {filteredStudies.length > 0 ? (
          filteredStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl"
            >
              <div className="md:flex">
                <div className="md:w-1/3 relative h-64 md:h-auto min-h-[256px]">
                  <Image
                    src={study.banner}
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-[#BFA85F]/10 text-[#BFA85F] px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mr-4">
                      {study.categoryName}
                    </span>
                    <h3 className="text-2xl font-bold font-instrument-serif text-gray-900">
                      {study.title}
                    </h3>
                  </div>
                  <p className="text-lg text-gray-600 mb-6 font-semibold font-dm-sans">
                    {study.company}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-[#BFA85F] mb-3 font-dm-sans">
                        Challenge
                      </h4>
                      <p className="text-[14px] text-gray-600 mb-6 line-clamp-3 leading-relaxed font-dm-sans font-light">
                        {study.challenge}
                      </p>

                      <h4 className="text-sm font-bold uppercase tracking-widest text-[#BFA85F] mb-3 font-dm-sans">
                        Solution
                      </h4>
                      <p className="text-[14px] text-gray-600 line-clamp-3 leading-relaxed font-dm-sans font-light">
                        {study.solution}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-[#BFA85F] mb-3 font-dm-sans">
                        Results
                      </h4>
                      <ul className="space-y-4 mb-8">
                        <li className="flex items-start text-gray-700">
                          <span className="mr-3 text-[#BFA85F] text-[18px]">
                            →
                          </span>
                          <span className="text-[14px] font-dm-sans font-medium line-clamp-2 mt-1">
                            {study?.results[0]}
                          </span>
                        </li>
                      </ul>

                      <Link
                        href={`/case-studies/${study.slug || ""}`}
                        className="inline-flex items-center gap-2 bg-primary text-white px-[32px] py-[14px] rounded-[4px] text-[13px] font-semibold tracking-wider font-dm-sans uppercase transition-all hover:bg-primary/90 shadow-md"
                      >
                        Read Case Study
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 font-dm-sans italic">
              No results found for this category.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CaseStudiesFilter;
