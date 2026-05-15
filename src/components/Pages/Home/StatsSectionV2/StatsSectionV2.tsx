"use client";

import React from "react";
import Container from "../../../Shared/Container/Container";

const stats = [
  { value: "$2,000,000", label: "Revenue Generated" },
  { value: "4,372+", label: "Leads Delivered" },
  { value: "DMI Certified", label: "Professional Excellence" },
  { value: "10+", label: "Countries Served" },
  { value: "10+", label: "Years Experience" },
];

export default function StatsSectionV2() {
  return (
    <section className="bg-primary ">
      <Container>
        <div className="grid grid-cols-2 xl:grid-cols-5 ">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-center py-10 px-4 text-center border  border-gray-800/50`}
            >
              <h2 className="text-primary text-2xl md:text-3xl lg:text-4xl font-dm-sans font-bold mb-2 tracking-tight">
                {stat.value}
              </h2>
              <p className="text-gray-500 text-[10px] md:text-xs font-dm-sans font-medium tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
