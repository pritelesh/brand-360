import Container from "@/components/Shared/Container/Container";

const OurStory = () => {
  const timelineItems = [
    {
      period: "Day 1",
      description: "Founded in Dhaka with a single obsession: results.",
    },
    {
      period: "Year 1",
      description:
        "First international clients. Proof the model works globally.",
    },
    {
      period: "Year 3",
      description: "Expanded to USA locations across 6 cities.",
    },
    {
      period: "Year 5",
      description: "$1M+ in client revenue generated. Team growing.",
    },
    {
      period: "Today",
      description: "$2M+ revenue, 4,400+ leads, 12+ countries, 10+ years.",
    },
  ];
  return (
    <section className="py-24 bg-white overflow-hidden border-t border-gray-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[55%_42%] gap-[60px] items-start">
          {/* Left: Content */}
          <div className="flex flex-col space-y-10">
            <h2 className="font-instrument-serif font-normal text-[32px] md:text-[48px] leading-[1.1] text-primary max-w-2xl">
              Built to Go Global. <br />
              <i className="text-[#BFA85F]">From Day One.</i>
            </h2>
            <div className="space-y-8">
              <p className="font-dm-sans font-normal text-[16px] md:text-[18px] leading-[1.8] text-gray-600 text-left">
                I started Brand 360 Degree after one realization: I could get
                results. Not just decent results — the kind that move the needle
                for businesses in a real way.
              </p>
              <p className="font-dm-sans font-normal text-[16px] md:text-[18px] leading-[1.8] text-gray-600 text-left">
                The next question was: why stay local? The internet doesn&apos;t
                have borders, and neither does great marketing. So we built an
                agency designed from the ground up to serve ambitious brands
                anywhere in the world — from real estate brokers in the USA to
                fashion brands in Bangladesh — with the same obsession for
                performance and the same standard of work.
              </p>
            </div>
          </div>

          {/* Right: Journey Timeline */}
          <div className="relative pl-0 lg:pl-12">
            <div className="space-y-0 relative">
              {/* Vertical Line */}
              <div className="absolute left-1 top-2 bottom-2 w-[2px] bg-gray-100"></div>

              {timelineItems.map((item, index) => (
                <div key={index} className="relative pl-10 pb-10 last:pb-0 group">
                  {/* Dot */}
                  <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-gray-200 group-hover:bg-[#BFA85F] transition-colors duration-300 z-10 border-2 border-white shadow-sm"></div>

                  <div className="flex flex-col">
                    <h4 className="font-dm-sans font-bold text-[12px] tracking-[0.2em] text-[#BFA85F] uppercase mb-2">
                      {item.period}
                    </h4>
                    <p className="font-dm-sans font-medium text-[14px] md:text-[16px] leading-[1.6] text-gray-700 max-w-sm group-hover:text-primary transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default OurStory;
