"use client";
import React, { useState, useEffect, useRef } from "react";
import Container from "@/components/Shared/Container/Container";

interface StatCardProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  decimals?: number;
}

// Simple custom CountUp implementation without any external dependencies
const CustomCountUp = ({
  start,
  end,
  duration,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  start: number;
  end: number;
  duration: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) => {
  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!hasStarted) {
      setHasStarted(true);
      return;
    }

    let startTime: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Smooth easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = start + (end - start) * easeOutQuart;

      setCount(currentCount);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Ensure we end exactly at the target value
        setCount(end);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [start, end, duration, hasStarted]);

  // Format the number
  const formatValue = (val: number) => {
    if (val >= 1_000_000) {
      return (val / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    }
    if (val >= 1_000) {
      return (val / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return val.toFixed(decimals);
  };

  return (
    <span>
      {prefix}
      {formatValue(count)}
      {suffix}
    </span>
  );
};

const StatCard = ({
  value,
  suffix = "",
  prefix = "",
  label,
  decimals = 0,
}: StatCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const currentRef = cardRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div ref={cardRef} className="flex flex-col items-center">
      <div className="text-[22px] md:text-[28px] font-syne font-extrabold text-primary leading-none tracking-normal">
        {isVisible ? (
          <CustomCountUp
            start={0}
            end={value}
            duration={2.5}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
          />
        ) : (
          <span>
            {prefix}0{suffix}
          </span>
        )}
      </div>
      <div className="text-[12px] font-dm-sans font-light text-gray-500 mt-1 uppercase tracking-[0.04em]">
        {label}
      </div>
    </div>
  );
};

const STATS = [
  { value: 2000000, prefix: "$", suffix: "+", label: "Revenue Generated" },
  { value: 4400, suffix: "+", label: "Leads Delivered" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "+", label: "Country Served" },
];


const Results = () => {
  return (
    <section className="w-full bg-white pb-10">
      <Container className="px-4 md:px-[80px]">
        <div className="flex flex-col md:flex-row items-stretch justify-center">
          {STATS.map((s, i) => (
            <div
              key={i}
              className={`flex-1 flex flex-col items-center justify-center h-[80px] border border-gray-200 ${
                i !== 0 ? "md:border-l-0" : ""
              } ${i !== 0 ? "border-t-0 md:border-t" : ""}`}
            >
              <StatCard {...s} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Results;
