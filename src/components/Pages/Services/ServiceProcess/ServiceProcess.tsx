import Container from "@/components/Shared/Container/Container";

const ServiceProcess: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description:
        "We analyze your business, goals, and target audience to create a customized digital marketing strategy.",
    },
    {
      number: "02",
      title: "Planning & Setup",
      description:
        "Our team develops detailed campaign plans and sets up all necessary tools and tracking systems.",
    },
    {
      number: "03",
      title: "Implementation",
      description:
        "We execute your campaigns across all selected channels with continuous optimization.",
    },
    {
      number: "04",
      title: "Monitoring & Optimization",
      description:
        "Regular performance analysis and campaign adjustments to maximize your ROI and results.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100/50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[28px] md:text-[44px] leading-[1.1] text-primary mb-6">
            Our <i className="text-[#BFA85F]">Process</i>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gray-200 border border-gray-200">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-[32px] relative overflow-hidden flex flex-col group min-h-[220px]"
            >
              {/* Decorative Number */}
              <div className="absolute top-2 right-4 font-instrument-serif font-bold text-[48px] text-[#BFA85F] opacity-[0.08] select-none">
                {step.number}
              </div>

              {/* Timing Tag */}
              <div className="mb-6">
                <span className="font-dm-sans font-medium text-[10px] tracking-[0.12em] text-[#BFA85F] bg-[#BFA85F]/10 px-[10px] py-[4px] rounded-[2px] uppercase">
                  {index === 0
                    ? "Week 1"
                    : index === 1
                    ? "Week 2"
                    : index === 2
                    ? "Week 3"
                    : "Ongoing"}
                </span>
              </div>

              <h3 className="font-instrument-serif font-normal text-[20px] text-primary mb-[12px]">
                {step.title}
              </h3>
              <p className="font-dm-sans font-light text-[13px] leading-[1.6] text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServiceProcess;
