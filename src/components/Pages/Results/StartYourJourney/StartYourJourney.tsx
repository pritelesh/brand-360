import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const StartYourJourney: React.FC = () => {
  return (
    <section className="py-20 bg-primary  text-white">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">
            Start Your Success Journey
          </h2>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Ready to see similar results for your business? Let&apos;s discuss
            your goals and create a customized strategy that delivers measurable
            growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Your Free Consultation
            </Link>
            <Link
              href="/services"
              className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold bg-white hover:text-primary transition-colors"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default StartYourJourney;
