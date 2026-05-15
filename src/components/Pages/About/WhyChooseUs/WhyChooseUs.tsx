import Container from "@/components/Shared/Container/Container";

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      title: "No Lock-In Contracts",
      description:
        "We believe in keeping clients through results, not legal loops. Our performance is our contract.",
    },
    {
      title: "Senior Strategist Assigned",
      description:
        "Every client works directly with a senior performance marketer, not an entry-level account manager.",
    },
    {
      title: "Revenue-First Reporting",
      description:
        "No vanity metrics. We report on what actually matters: pipeline, sales, and ROI.",
    },
    {
      title: "Global Reach, Local Precision",
      description:
        "We understand international markets while maintaining the local nuance required for conversion.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[26px] md:text-[40px] leading-[1.1] text-primary mb-6">
            Why Choose <i className="text-[#BFA85F]">Brand 360?</i>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-sm p-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-dm-sans font-medium text-[15px] leading-none text-primary mb-[6px] flex items-center gap-2">
                <span className="text-[#BFA85F]">•</span>
                {reason.title}
              </h3>
              <p className="font-dm-sans font-light text-[13px] leading-[1.6] text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
