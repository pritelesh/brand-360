import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const BlogHero: React.FC = () => {
  return (
    <section className="bg-primary text-white py-20 lg:py-32">
      <Container>
        <div className="flex flex-col items-center text-center space-y-8">
          <h1 className="font-instrument-serif font-normal text-[32px] md:text-[52px] leading-[1.05] tracking-tight">
            Insight, Strategies & <br />
            <i className="text-[#BFA85F]">Marketing Mastery.</i>
          </h1>
          <p className="font-dm-sans font-light text-[15px] md:text-[16px] leading-[1.75] text-white/60 max-w-[540px] mx-auto">
            Stay updated with the latest digital marketing trends, strategies,
            and insights that can help grow your business.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
            <Link
              href="#newsletter"
              className="font-dm-sans font-semibold text-[13px] tracking-[0.10em] text-white bg-primary border border-white/20 px-[36px] py-[16px] rounded-[4px] uppercase transition hover:bg-white/10"
            >
              Get Updates
            </Link>
            <Link
              href="#featured"
              className="font-dm-sans font-normal text-[13px] text-white/60 flex items-center gap-2 hover:text-white transition-colors"
            >
              → Read Latest
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BlogHero;
