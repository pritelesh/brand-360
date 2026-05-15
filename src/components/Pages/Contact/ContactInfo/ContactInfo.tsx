import Container from "@/components/Shared/Container/Container";

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: (
        <svg
          className="w-8 h-8 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "Phone",
      details: ["+8801937087183"],
      description: "Call us for immediate assistance",
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-[#BFA85F]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Email",
      details: ["hello@brand360degree.com"],
      description: "Send us an email anytime",
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-[#BFA85F]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: "Address",
      details: ["Ga-114/4 Middle Badda", "Dhaka 1212"],
      description: "Visit our office",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[26px] md:text-[40px] leading-[1.1] text-primary mb-6">
            Get in <i className="text-[#BFA85F]">Touch</i>
          </h2>
          <p className="font-dm-sans font-light text-[15px] md:text-[18px] text-gray-500 max-w-2xl mx-auto leading-relaxed">
            We&apos;re here to help you succeed. Choose the most convenient way
            to reach us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="text-center bg-gray-50 rounded-lg p-8 group hover:shadow-xl transition-all duration-500"
            >
              <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform duration-500">
                {method.icon}
              </div>
              <h3 className="font-dm-sans font-semibold text-[14px] leading-[1] text-primary mb-[6px] uppercase tracking-wider">
                {method.title}
              </h3>
              <div className="space-y-1 mb-4">
                {method.details.map((detail, detailIndex) => {
                  let href = "";
                  if (method.title === "Phone") {
                    href = `tel:${detail.replace(/\s+/g, "")}`;
                  } else if (method.title === "Email") {
                    href = `mailto:${detail}`;
                  }

                  if (href) {
                    return (
                      <a
                        key={detailIndex}
                        href={href}
                        className="block font-dm-sans font-light text-[13px] leading-[1.5] text-[#BFA85F] hover:text-primary transition-colors"
                      >
                        {detail}
                      </a>
                    );
                  }

                  return (
                    <p
                      key={detailIndex}
                      className="font-dm-sans font-light text-[13px] leading-[1.5] text-gray-500 underline underline-offset-4 decoration-gray-200"
                    >
                      {detail}
                    </p>
                  );
                })}
              </div>
              <p className="font-dm-sans font-light text-[11px] text-gray-400 italic">
                {method.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ContactInfo;
