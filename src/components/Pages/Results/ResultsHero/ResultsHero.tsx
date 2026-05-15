import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const ResultsHero: React.FC = () => {
  return (
    <section className=" text-white py-20 bg-primary">
      <Container>
        <div className="text-center">
          <h1 className="text-5xl font-instrument-serif italic mb-6">
            Our Results
          </h1>
          <p className="text-xl font-dm-sans font-light max-w-3xl mx-auto leading-relaxed mb-8">
            See the measurable impact we&apos;ve delivered for our clients
            across various industries and business sizes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/case-studies"
              className="bg-white text-primary px-8 py-3 rounded-lg font-dm-sans font-semibold hover:bg-gray-100 transition-colors"
            >
              View Case Studies
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-primary px-8 py-3 rounded-lg font-dm-sans font-semibold bg-white hover:text-primary transition-colors"
            >
              Get Your Results
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ResultsHero;
