import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../Container/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white border-t border-white/5 pt-[60px] pb-0 font-dm-sans">
      <Container className="md:px-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-[60px] mb-[60px]">
          {/* Column 1: Brand Info */}
          <div className="max-w-[280px]">
            <Link href="/" className="block mb-6">
              <Image
                src="/logo.png"
                alt="Brand 360 Logo"
                width={150}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-white/60 font-light text-[13px] leading-[1.75] mb-6">
              A global performance marketing agency that turns your marketing
              spend into measurable, predictable revenue.
            </p>

            <a
              href="mailto:hello@brand360degree.com"
              className="font-dm-sans font-normal text-[13px] text-[#BFA85F] hover:opacity-80 transition-opacity block leading-none"
            >
              hello@brand360degree.com
            </a>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-dm-sans font-semibold text-[11px] tracking-[0.16em] uppercase text-white mb-1 relative inline-block">
              NAVIGATION
            </h3>
            <div className="w-[24px] h-[1px] bg-[#BFA85F] mb-[20px]"></div>
            <ul className="space-y-[10px]">
              {[
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Case Studies", href: "/case-studies" },
                { name: "Blog", href: "/blog" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 font-light text-[13px] hover:text-white group transition-all flex items-center gap-2"
                  >
                    <span className="text-[#BFA85F]">→</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-dm-sans font-semibold text-[11px] tracking-[0.16em] uppercase text-white mb-1 relative inline-block">
              SERVICES
            </h3>
            <div className="w-[24px] h-[1px] bg-[#BFA85F] mb-[20px]"></div>
            <ul className="space-y-[10px]">
              {[
                "Google Ads / PPC",
                "Facebook & Instagram",
                "SEO & Content",
                "Email Marketing",
                "LinkedIn Outreach",
                "Social Media Mgmt",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-white/60 font-light text-[13px] hover:text-white group transition-all flex items-center gap-2"
                  >
                    <span className="text-[#BFA85F]">→</span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div>
            <h3 className="font-dm-sans font-semibold text-[11px] tracking-[0.16em] uppercase text-white mb-1 relative inline-block">
              LOCATIONS
            </h3>
            <div className="w-[24px] h-[1px] bg-[#BFA85F] mb-[20px]"></div>
            <div className="space-y-[24px]">
              <div>
                <div className="text-[#BFA85F] font-semibold text-[12px] leading-[1.4] mb-1">
                  Dhaka, BD (HQ)
                </div>
                <div className="text-white/60 font-light text-[12px] leading-[1.4]">
                  Ga-114/4 Middle Badda, Dhaka 1212
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Link
                  href="/contact"
                  className="text-white/60 font-light text-[13px] hover:text-white transition-all underline decoration-white/20 underline-offset-4"
                >
                  Book a Strategy Call
                </Link>
                <a
                  href="https://wa.me/8801937087183"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 font-light text-[13px] hover:text-white transition-all underline decoration-white/20 underline-offset-4"
                >
                  +8801937087183
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="bg-primary/95 border-t border-white/5 h-[48px] flex items-center">
        <Container className="md:px-[80px] flex justify-between items-center w-full">
          <div className="text-white/40 font-light text-[11px]">
            ©{currentYear} Brand 360 Degree. All Rights Reserved.
          </div>

          <div className="flex items-center gap-8">
            <Link
              href="/privacy-policy"
              className="text-white/40 font-light text-[11px] hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/sitemap"
              className="text-white/40 font-light text-[11px] hover:text-white transition-colors"
            >
              Sitemap
            </Link>
            <div className="hidden md:block font-dm-sans font-normal text-[11px] text-white/40 ml-4">
              hello@brand360degree.com
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
