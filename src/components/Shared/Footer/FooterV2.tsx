"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../Container/Container";

export default function FooterV2() {
  return (
    <footer
      id="footer-v2"
      className="bg-black text-white/60 py-16 border-t border-white/5"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Brand 360 Logo"
                width={150}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              A global performance marketing agency empowering brands to achieve
              limitless growth through data-driven strategies.
            </p>
            <Link
              href="mailto:hello@brand360degree.com"
              className="text-white text-sm hover:underline"
            >
              hello@brand360degree.com
            </Link>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-white font-bold text-sm tracking-widest uppercase">
              WHERE TO?
            </h3>
            <ul className="flex flex-col space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/results"
                  className="hover:text-white transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-white font-bold text-sm tracking-widest uppercase">
              GET IN TOUCH
            </h3>
            <ul className="flex flex-col space-y-3 text-sm">
              <li>
                <Link
                  href="mailto:hello@brand360degree.com"
                  className="hover:text-white transition-colors"
                >
                  hello@brand360degree.com
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations Column */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-white font-bold text-sm tracking-widest uppercase">
              LOCATIONS
            </h3>
            <ul className="flex flex-col space-y-3 text-sm">
              <li className="flex items-center text-white font-medium">
                <span>Dhaka, Bangladesh (HQ)</span>
              </li>
              <li className="hover:text-white transition-colors">
                Colorado Springs, CO
              </li>
              <li className="hover:text-white transition-colors">Denver, CO</li>
              <li className="hover:text-white transition-colors">
                San Diego, CA
              </li>
              <li className="hover:text-white transition-colors">
                Columbus, OH
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-xs">
            ©{new Date().getFullYear()} Brand 360 Degree. All Rights Reserved.
          </div>
          <div className="flex space-x-6 text-xs">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
