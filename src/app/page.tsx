import WhyChooseUs from "@/components/Pages/About/WhyChooseUs/WhyChooseUs";
import Collaboration from "@/components/Pages/Home/Collaboration/Collaboration";
import Features from "@/components/Pages/Home/Features/Features";
import Growth from "@/components/Pages/Home/Growth/Growth";
import HeroSection from "@/components/Pages/Home/HeroSection/HeroSection";
import OurProcess from "@/components/Pages/Home/OurProcess/OurProcess";
import RealWorldResultsV2 from "@/components/Pages/Home/RealWorldResultsV2/RealWorldResultsV2";
import Results from "@/components/Pages/Home/Results/Results";
import Testimonial from "@/components/Pages/Home/Testimonial/Testimonial";
import OurServices from "@/components/Pages/Services/OurServices/OurServices";

export default function Page() {
  return (
    <div>
      <HeroSection />
      <Results />
      <Features />
      <OurProcess />
      <RealWorldResultsV2 />
      <OurServices />
       <WhyChooseUs />
      <Growth />
      <Testimonial/>
      <Collaboration/>
    </div>
  );
}
