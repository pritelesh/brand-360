"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import Container from "../Container/Container";

const HeaderV2 = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "ABOUT", path: "/about" },
    { name: "SERVICES", path: "/services" },
    { name: "RESULTS", path: "/results" },
    { name: "BLOG", path: "/blog" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav
      id="header-v2"
      className="sticky top-0 z-50 bg-primary/90 backdrop-blur-md border-b border-gray-800"
    >
      <Container>
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Brand 360 Logo"
              width={180}
              height={50}
              className="h-12 w-auto object-contain brightness-0 invert"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-widest"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2.5 rounded-sm font-bold transition-all"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white focus:outline-none text-2xl"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-primary border-b border-gray-800">
          <Container>
            <div className="pt-2 pb-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-widest"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block bg-secondary hover:bg-secondary/80 text-primary px-6 py-3 rounded-sm font-bold text-center w-full transition-all"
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

export default HeaderV2;
