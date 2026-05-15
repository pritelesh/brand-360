import ServicesHero from "@/components/Pages/Services/ServicesHero/ServicesHero";
import OurServices from "@/components/Pages/Services/OurServices/OurServices";
import ServiceProcess from "@/components/Pages/Services/ServiceProcess/ServiceProcess";
import WhyOurServices from "@/components/Pages/Services/WhyOurServices/WhyOurServices";
import GetStarted from "@/components/Pages/Services/GetStarted/GetStarted";

export default function ServicesPage() {
  return (
    <div>
      <ServicesHero />
      <OurServices />
      <ServiceProcess />
      <WhyOurServices />
      <GetStarted />
    </div>
  );
}
