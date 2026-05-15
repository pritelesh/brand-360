import Image from "next/image";
import image from "../../../../../public/assets/images/homepage-timeline-1536x1119.png";
import Container from "../../../Shared/Container/Container";

const OurProcess = () => {
  return (
    <section className="bg-white py-[48px] md:py-[80px]">
      <Container>
        <div className="flex flex-col items-start text-left">
          <h2 className="font-instrument-serif font-normal text-[26px] md:text-[40px] leading-[1.2] text-primary mb-2">
            Brand 360 Powering Your Marketing
          </h2>
          <p className="font-dm-sans font-light text-[15px] md:text-[16px] leading-[1.85] text-gray-700 max-w-4xl">
            We deliver end-to-end marketing solutions designed to elevate your
            brand and drive measurable growth.
          </p>
        </div>

        <div className="mt-[40px] w-full">
          <Image
            src={image}
            alt="Brand 360 Degree Timeline"
            width={1536}
            height={1119}
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </Container>
    </section>
  );
};

export default OurProcess;
