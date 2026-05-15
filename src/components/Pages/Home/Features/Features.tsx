import { FiTarget, FiZap, FiUsers } from "react-icons/fi";
import Container from "../../../Shared/Container/Container";

const features = [
  {
    icon: <FiTarget size={28} />,
    title: "We Chase Revenue, Not Vanity Metrics",
    description:
      "Every campaign built around what goes into your bank account. No vanity metrics — just pipeline and revenue.",
  },
  {
    icon: <FiZap size={28} />,
    title: "Own Your Full Revenue Funnel",
    description:
      "We build the entire system — traffic, nurture, and conversion. Nothing leaks.",
  },
  {
    icon: <FiUsers size={28} />,
    title: "A Growth Partner You Can Rely On",
    description:
      "A dedicated senior strategist, not an account manager. Direct access. No ticket queues.",
  },
];

const Features = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        {/* Section Tag */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-[24px] h-[1px] bg-primary opacity-30"></div>
          <span className="font-dm-sans font-medium text-[11px] tracking-[0.20em] text-primary uppercase">
            WHY CHOOSE BRAND-360
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="font-instrument-serif font-normal text-[28px] md:text-[44px] leading-[1.1] text-primary mb-12 max-w-2xl">
          A systematic approach to <i className="text-[#BFA85F]">profitable</i> growth and <i className="text-[#BFA85F]">predictable</i> revenue.
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border border-[#E6E6E6] rounded-[8px] py-[40px] px-[36px] flex flex-col h-full bg-white transition hover:shadow-sm"
            >
              {/* Pillar Number */}
              <div className="font-syne font-bold text-[11px] tracking-[0.18em] text-primary opacity-60 mb-6 uppercase">
                PILLAR 0{index + 1}
              </div>

              {/* Icon */}
              <div className="text-primary mb-[16px]">{feature.icon}</div>

              {/* Heading */}
              <h3 className="font-instrument-serif font-normal text-[22px] leading-[1.2] text-primary mb-[12px]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="font-dm-sans font-light text-[15px] leading-relaxed text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
