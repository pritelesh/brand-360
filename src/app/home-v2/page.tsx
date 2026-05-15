"use client";
import HeroSectionV2 from "@/components/Pages/Home/HeroSectionV2/HeroSectionV2";
import RealWorldResultsV2 from "@/components/Pages/Home/RealWorldResultsV2/RealWorldResultsV2";
import StatsSectionV2 from "@/components/Pages/Home/StatsSectionV2/StatsSectionV2";
import TestimonialV2 from "@/components/Pages/Home/TestimonialV2/TestimonialV2";
import WhyChooseUsV2 from "@/components/Pages/Home/WhyChooseUsV2/WhyChooseUsV2";
import CtaSectionV2 from "@/components/Pages/Home/CtaSectionV2/CtaSectionV2";

export default function PageV2() {
  return (
    <>
      <HeroSectionV2 />
      <StatsSectionV2 />
      <WhyChooseUsV2 />
      <RealWorldResultsV2 />
      <TestimonialV2 />
      <CtaSectionV2 />
    </>
  );
}
