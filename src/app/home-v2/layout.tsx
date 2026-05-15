"use client";

import React from "react";
import HeaderV2 from "@/components/Shared/Header/HeaderV2";
import FooterV2 from "@/components/Shared/Footer/FooterV2";

export default function HomeV2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-primary min-h-screen flex flex-col">
      <style jsx global>{`
        /* Hide the default header and footer from the root layout on Home V2 pages */
        nav:not(#header-v2),
        footer:not(#footer-v2) {
          display: none !important;
        }
      `}</style>
      <HeaderV2 />
      <main className="flex-grow">{children}</main>
      <FooterV2 />
    </div>
  );
}
