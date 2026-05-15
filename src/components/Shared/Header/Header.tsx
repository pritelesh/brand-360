"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import Container from "../Container/Container";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "ABOUT", path: "/about" },
    { name: "SERVICES", path: "/services" },
    { name: "RESULTS", path: "/results" },
    { name: "BLOG", path: "/blog" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <Container className="px-4 md:px-[80px]">
        <div className="flex justify-between items-center h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Brand 360 Logo"
              width={180}
              height={50}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-gray-800 hover:text-primary transition-all font-dm-sans font-normal text-[13px] tracking-[0.06em] uppercase"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-sm font-dm-sans font-semibold text-[12px] tracking-[0.10em] uppercase transition-all shadow-sm"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-800 focus:outline-none text-2xl"
            >
              ☰
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-sm border-t border-gray-100">
          <Container>
            <div className="pt-4 pb-8 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className="block text-gray-800 hover:text-primary transition-all font-dm-sans font-normal text-[13px] tracking-[0.06em] uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-sm font-dm-sans font-semibold text-[12px] tracking-[0.10em] uppercase text-center w-full transition-all shadow-sm"
                onClick={() => setMenuOpen(false)}
              >
                GET A QUOTE
              </Link>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
};

export default Header;
