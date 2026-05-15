"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/Shared/Container/Container";

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How long does it take to see results from digital marketing?",
      answer:
        "Results vary depending on the service and your industry. SEO typically takes 3-6 months to show significant improvements, while PPC campaigns can generate results within days. We provide detailed timelines during our initial consultation.",
    },
    {
      question: "What's included in your digital marketing packages?",
      answer:
        "Our packages include strategy development, campaign setup, ongoing optimization, regular reporting, and dedicated account management. Specific services vary by package, but all include performance tracking and monthly strategy reviews.",
    },
    {
      question: "Do you work with small businesses?",
      answer:
        "Absolutely! We work with businesses of all sizes, from startups to enterprise companies. We have specialized packages designed specifically for small businesses with budget-friendly options and scalable solutions.",
    },
    {
      question: "How do you measure success and ROI?",
      answer:
        "We track key performance indicators (KPIs) specific to your goals, including website traffic, lead generation, conversion rates, and revenue growth. We provide detailed monthly reports showing your ROI and campaign performance.",
    },
    {
      question: "Can you help with our existing digital marketing efforts?",
      answer:
        "Yes! We can audit your current campaigns, identify areas for improvement, and either optimize your existing efforts or help transition to new strategies. We work with your current team and tools whenever possible.",
    },
    {
      question: "What makes Brand 360 different from other agencies?",
      answer:
        "We combine data-driven strategies with creative excellence, offer transparent reporting, provide dedicated account managers, and focus on long-term partnerships. Our proven track record speaks to our commitment to results.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We&apos;ve got answers. Here are some common
            questions we receive from our clients.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link
              href="#contact-form"
              className="inline-flex items-center text-primary font-semibold hover:text-secondary transition-colors"
            >
              Contact us for more information
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
