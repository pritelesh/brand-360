import Container from "@/components/Shared/Container/Container";

const OurMission = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Mission & Vision
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to empowering businesses with innovative digital
            solutions that drive growth and create lasting impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {/* Mission Card */}
          <div className="bg-white p-8 border-t-2 border-[#BFA85F] rounded-sm shadow-sm transition hover:shadow-lg">
            <h3 className="font-instrument-serif font-normal text-[18px] leading-[1.2] text-primary mb-[12px]">
              Our Mission
            </h3>
            <p className="font-dm-sans font-light text-[14px] leading-[1.75] text-gray-600">
              To build marketing systems that generate real, trackable revenue
              for our clients — with full transparency, no vanity metrics, and a
              team that treats your growth like their own.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white p-8 border-t-2 border-[#BFA85F] rounded-sm shadow-sm transition hover:shadow-lg">
            <h3 className="font-instrument-serif font-normal text-[18px] leading-[1.2] text-primary mb-[12px]">
              Our Vision
            </h3>
            <p className="font-dm-sans font-light text-[14px] leading-[1.75] text-gray-600">
              To be the most trusted performance marketing agency for ambitious
              businesses worldwide — proving that where you&apos;re from has
              nothing to do with the results you can deliver.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default OurMission;
