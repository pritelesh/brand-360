import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const GetInTouch: React.FC = () => {
  return (
    <section className="py-20 bg-primary text-white">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Don&apos;t wait to transform your digital presence. Contact us today
            for a free consultation and discover how we can help grow your
            business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contact-form"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="tel:+8801937087183"
              className="border-2 border-white text-primary px-8 py-3 rounded-lg font-semibold bg-white hover:text-primary transition-colors"
            >
              Call +8801937087183
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 text-center max-w-lg mx-auto">
            <div>
              <div className="text-3xl font-bold mb-2 font-syne uppercase tracking-wider">
                24h
              </div>
              <div className="text-[#BFA85F] font-dm-sans text-sm font-semibold uppercase tracking-widest">
                Response Time
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2 font-syne uppercase tracking-wider">
                Free
              </div>
              <div className="text-[#BFA85F] font-dm-sans text-sm font-semibold uppercase tracking-widest">
                Consultation
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default GetInTouch;
