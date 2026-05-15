import Container from "@/components/Shared/Container/Container";
import {
  HiPresentationChartLine,
  HiEye,
  HiGlobeAlt,
  HiBriefcase,
  HiBolt,
  HiArrowPath,
} from "react-icons/hi2";

const OurValues = () => {
  const values = [
    {
      icon: <HiPresentationChartLine className="w-8 h-8 text-primary" />,
      title: "Revenue First",
      description:
        "We measure everything in one currency: business growth. Impressions don't pay bills.",
    },
    {
      icon: <HiEye className="w-8 h-8 text-primary" />,
      title: "Radical Transparency",
      description:
        "You see exactly what we're doing, why, and what it returned. No smoke, no mirrors.",
    },
    {
      icon: <HiGlobeAlt className="w-8 h-8 text-primary" />,
      title: "Global Ambition",
      description:
        "We serve clients in 12+ countries. We hire the best talent regardless of geography.",
    },
    {
      icon: <HiBriefcase className="w-8 h-8 text-primary" />,
      title: "Ownership Mentality",
      description:
        "We treat your campaigns like they're our own money on the line. Because reputation is.",
    },
    {
      icon: <HiBolt className="w-8 h-8 text-primary" />,
      title: "Speed & Precision",
      description:
        "We move fast without cutting corners. Most clients see lead flow within 30 days.",
    },
    {
      icon: <HiArrowPath className="w-8 h-8 text-primary" />,
      title: "Long-Term Thinking",
      description:
        "We optimize for your sustainable growth, not for short-term metrics that look good in reports.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[28px] md:text-[44px] leading-[1.1] text-primary mb-6">
            Our Core <i className="text-[#BFA85F]">Values</i>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-sm px-[36px] py-[40px] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-[14px] text-[28px] text-[#BFA85F]">
                {value.icon}
              </div>
              <h3 className="font-instrument-serif font-normal text-[18px] leading-[1.2] text-primary mb-[8px]">
                {value.title}
              </h3>
              <p className="font-dm-sans font-light text-[13px] leading-[1.7] text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurValues;
