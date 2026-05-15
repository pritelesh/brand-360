"use client";

import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import Container from "@/components/Shared/Container/Container";
import { API_BASE } from "@/config/api";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState<{
    open: boolean;
    message: string;
    isError: boolean;
  }>({ open: false, message: "", isError: false });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        fullName: formData.name,
        email: formData.email,
        companyName: formData.company,
        phoneNumber: formData.phone,
        service: formData.service,
        monthlyBudget: formData.budget,
        message: formData.message,
      };

      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        const msg =
          err?.message || err?.error?.message || "Failed to send message.";
        toast.error(msg);
      } else {
        setModal({
          open: true,
          message:
            "Thank you for your message! We'll get back to you within 24 hours.",
          isError: false,
        });
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          service: "",
          budget: "",
          message: "",
        });
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact-form" className="py-20 bg-gray-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-instrument-serif font-normal text-[36px] leading-[1.1] text-primary mb-6">
                Send Us a <i className="text-[#BFA85F]">Message</i>
              </h2>
              <p className="font-dm-sans font-light text-[15px] md:text-[16px] text-gray-500 max-w-xl mx-auto leading-relaxed">
                Fill out the form below and we&apos;ll get back to you as soon
                as possible.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Full Name{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#BFA85F] transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Email Address{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#BFA85F] transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Company Name{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#BFA85F] transition-all"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Phone Number{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#BFA85F] transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="service"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Service Interested In{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] focus:outline-none focus:border-[#BFA85F] appearance-none cursor-pointer transition-all"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23BFA85F' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                        backgroundSize: "1.2rem",
                      }}
                    >
                      <option value="">Select a service</option>
                      <option value="seo">SEO</option>
                      <option value="ppc">PPC Advertising</option>
                      <option value="social-media">
                        Social Media Marketing
                      </option>
                      <option value="content-marketing">
                        Content Marketing
                      </option>
                      <option value="email-marketing">Email Marketing</option>
                      <option value="analytics">Analytics & Reporting</option>
                      <option value="full-service">Full Service Package</option>
                      <option value="consultation">Consultation Only</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                    >
                      Monthly Budget{" "}
                      <span className="text-[#BFA85F]" aria-hidden>
                        *
                      </span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      className="w-full h-[48px] px-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] focus:outline-none focus:border-[#BFA85F] appearance-none cursor-pointer transition-all"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23BFA85F' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                        backgroundSize: "1.2rem",
                      }}
                    >
                      <option value="">Select budget range</option>
                      <option value="under-2k">Under $2,000</option>
                      <option value="2k-5k">$2,000 - $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-plus">$25,000+</option>
                      <option value="discuss">Let&apos;s discuss</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-dm-sans font-semibold text-[13px] text-primary mb-[6px]"
                  >
                    Message{" "}
                    <span className="text-[#BFA85F]" aria-hidden>
                      *
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[140px] p-4 rounded-[4px] bg-gray-50 border border-gray-200 text-primary font-dm-sans font-light text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#BFA85F] transition-all"
                    placeholder="Tell us about your project, goals, and how we can help..."
                  />
                </div>

                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-[40px] py-[16px] bg-[#BFA85F] text-black font-dm-sans font-semibold text-[13px] tracking-[0.10em] rounded-[4px] uppercase transition-all hover:bg-[#BFA85F]/90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                  <p className="font-dm-sans font-light text-[11px] text-gray-400 mt-4 italic">
                    * Required. Response within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>
      <Toaster position="top-right" />
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() =>
              setModal({ open: false, message: "", isError: false })
            }
          ></div>
          <div className="relative bg-white w-full max-w-md mx-4 rounded-lg shadow-xl p-6">
            <div
              className={`mb-4 text-lg font-semibold ${modal.isError ? "text-red-600" : "text-green-600"}`}
            >
              {modal.isError ? "Submission Failed" : "Message Sent"}
            </div>
            <p className="text-gray-700 mb-6">{modal.message}</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setModal({ open: false, message: "", isError: false })
                }
                className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-secondary"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactForm;
