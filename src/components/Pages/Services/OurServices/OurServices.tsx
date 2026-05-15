import Container from "@/components/Shared/Container/Container";

const OurServices: React.FC = () => {
  const services = [
    {
      number: "01",
      title: "Google Ads / PPC",
      description:
        "High-intent search traffic captured at the exact moment of demand. We manage scale and efficiency.",
      outcome: "Dominant Search Visibility",
      features: ["Search Ads", "Display/YouTube", "Remarketing", "Shopping"],
    },
    {
      number: "02",
      title: "Facebook & Instagram",
      description:
        "Visual storytelling that stops the scroll and captures attention based on interests and behavior.",
      outcome: "Interests & Visual Demand",
      features: ["Meta Ads", "Creative Testing", "Audience Scaling", "IG Reels"],
    },
    {
      number: "03",
      title: "SEO & Content",
      description:
        "Long-term organic equity that builds trust and fills the top of your funnel sustainably.",
      outcome: "Organic Market Share",
      features: ["Keyword Strategy", "Technical SEO", "Content Maps", "Link Growth"],
    },
    {
      number: "04",
      title: "Email Marketing",
      description:
        "Owned-channel communication that builds deep relationships and maximizes customer LTV.",
      outcome: "Customer Retention & LTV",
      features: ["Flow Automation", "List Growth", "Segmentation", "A/B Testing"],
    },
    {
      number: "05",
      title: "LinkedIn Outreach",
      description:
        "Strategic B2B positioning that connects you with decision-makers in your target industries.",
      outcome: "B2B Decision-Maker Pipeline",
      features: ["Target Lists", "Message Mastery", "Sales Nav Sync", "Follow-ups"],
    },
    {
      number: "06",
      title: "Social Media Mgmt",
      description:
        "Consistent brand presence that builds community and social proof for your business.",
      outcome: "Community & Social Proof",
      features: ["Posting Cadence", "Brand Voice", "Engagement", "Insights"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[28px] md:text-[44px] leading-[1.1] text-primary mb-6">
            What We <i className="text-[#BFA85F]">Offer</i>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-sm p-[32px] border-t-2 border-transparent transition-all duration-400 hover:border-[#BFA85F] hover:shadow-xl"
            >
              <div className="font-dm-sans font-bold text-[11px] tracking-[0.18em] text-[#BFA85F]/60 uppercase mb-4">
                {service.number}
              </div>
              <h3 className="font-instrument-serif font-normal text-[22px] leading-[1.2] text-primary mb-[12px]">
                {service.title}
              </h3>
              <p className="font-dm-sans font-light text-[13px] leading-[1.75] text-gray-600 mb-[20px]">
                {service.description}
              </p>
              
              <div className="font-dm-sans font-medium text-[12px] tracking-[0.05em] text-[#BFA85F] uppercase mb-[24px] flex items-center gap-2">
                <span>→</span>
                {service.outcome}
              </div>

              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center font-dm-sans font-light text-[12px] leading-[1.6] text-gray-600 pl-3 relative"
                  >
                    <span className="absolute left-0 top-[7px] w-1 h-1 rounded-full bg-gray-400"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurServices;
