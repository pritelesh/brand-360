import Image from "next/image";
import Container from "../../../Shared/Container/Container";

const data = [
  {
    image:
      "https://res.cloudinary.com/dibooxmnd/image/upload/v1756125080/cloud-software_een87c.png",
    title: "Multi-Location Real Estate Brokerage",
    description:
      "Industry: REAL ESTATE - USA | Result: $22M Pipeline in 14 months | Strategy: Full-funnel paid media system (Google Search, Facebook lead gen, automated email)",
  },
  {
    image:
      "https://res.cloudinary.com/dibooxmnd/image/upload/v1756125127/sporting-goods_y9juar.png",
    title: "B2B SaaS - Real Estate Cloud Software",
    description:
      "Result: 312% More qualified leads | Strategy: LinkedIn + SEO content machine",
  },
  {
    image:
      "https://res.cloudinary.com/dibooxmnd/image/upload/v1756125212/luxury-resort_nyjyfm.png",
    title: "Sporting Goods - Ecommerce",
    description:
      "Result: 86% Organic Growth | Strategy: SEO and Content Marketing",
  },
  {
    image:
      "https://res.cloudinary.com/dibooxmnd/image/upload/v1756125212/luxury-resort_nyjyfm.png",
    title: "Luxury Hospitality - Resort",
    description:
      "Result: 126% Increase in ROI | Strategy: Paid media (Google Ads, Meta Ads) and CRO",
  },
];

const Growth = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-700 mb-12">
          Real World Results
        </h2>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                width={400}
                height={224}
                className="w-full h-56 object-cover"
              />

              {/* Text */}
              <div className="p-6 text-left">
                <h3 className="text-lg font-bold text-teal-600 mb-3 underline decoration-teal-600 underline-offset-[2px]">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Growth;
