import Container from "@/components/Shared/Container/Container";

const NewsletterSignup = () => {
  return (
    <section id="newsletter" className="py-20 bg-primary text-white">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-instrument-serif font-normal text-[28px] leading-[1.2] text-white mb-8">
            Stay Updated
          </h2>
          <p className="font-dm-sans font-light text-[15px] md:text-[16px] text-white/60 mb-10 max-w-xl mx-auto">
            Get the latest digital marketing insights and strategies delivered
            directly to your inbox.
          </p>

          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full h-[48px] px-4 rounded-[4px] bg-black/20 border border-white/20 text-white font-dm-sans font-light text-[14px] placeholder:text-white/30 focus:outline-none focus:border-[#BFA85F] transition-all"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto h-[48px] px-8 bg-[#BFA85F] text-black font-dm-sans font-semibold text-[12px] tracking-[0.10em] rounded-[4px] uppercase transition-all hover:bg-[#BFA85F]/90 active:scale-95"
              >
                Subscribe
              </button>
            </form>

            <p className="font-dm-sans font-light text-[11px] text-white/40 mt-4">
              No spam, unsubscribe anytime
            </p>
          </div>
        </div>

      </Container>
    </section>
  );
};

export default NewsletterSignup;
