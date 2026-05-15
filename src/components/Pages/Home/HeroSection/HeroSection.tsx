"use client";
import React from "react";
import Container from "../../../Shared/Container/Container";
import Link from "next/link";

export default function HeroSection() {
  const videoUrl = "https://youtu.be/fxm9NCe4anc?si=tX_8ldIVZm0inrHK";

  const getEmbedUrl = (url: string) => {
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1].split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    return url;
  };

  return (
    <section className="w-full bg-white">
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch py-10">
        {/* Left Side - Text */}
        <div className="flex flex-col justify-center space-y-6 text-center md:text-left">
          <h1 className="text-[38px] md:text-[64px] font-instrument-serif text-primary leading-[1.05] font-normal">
            We Don&apos;t Run Ads. <br />
            We Build Revenue Machines.
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto md:mx-0 text-[15px] md:text-[17px] font-dm-sans font-light leading-[1.75]">
            A full-funnel performance agency that turns your marketing spend
            into measurable, predictable growth — across every channel that
            matters.
          </p>

          {/* Two Buttons */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center md:justify-start items-center">
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary text-white px-[36px] py-[16px] rounded-[4px] font-dm-sans font-semibold text-[13px] tracking-[0.10em] leading-none shadow-md transition uppercase"
            >
              GET A PROPOSAL
            </Link>
            <Link
              href="/about"
              className="text-primary font-dm-sans font-normal text-[13px] leading-none hover:underline transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Side - Video */}
        <div className="flex flex-col justify-center items-center md:items-start space-y-5 w-full">
          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
            {/* If mp4 => <video> else <iframe> */}
            {videoUrl.endsWith(".mp4") ? (
              <video className="w-full h-full" controls>
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <iframe
                className="w-full h-full"
                src={getEmbedUrl(videoUrl)}
                title="Dynamic Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>

          {/* Short description under video */}
          <p className="text-gray-600 text-base md:text-lg max-w-xl font-dm-sans font-light">
            Watch this short video to see how our marketing strategies can help
            your business grow and reach more customers effectively.
          </p>
        </div>
      </Container>
      <div className="border-b border-gray-200 mb-6"></div>
    </section>
  );
}
