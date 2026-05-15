"use client";
import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const GetStarted = () => {
  return (
    <section className="py-20 bg-primary text-white">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Let&apos;s discuss your digital marketing goals and create a
            customized strategy that drives real results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-primary px-8 py-3 rounded-lg font-semibold bg-white hover:text-primary transition-colors"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default GetStarted;
