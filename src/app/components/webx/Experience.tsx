"use client";

import React, { useEffect, useRef, useState } from "react";

type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
};

const experiences: Experience[] = [
  {
    period: "Aug 2023 – Present",
    role: "Technical Lead",
    company: "Minisoft Business Solution LLP",
    location: "Mumbai / Hybrid",
    highlights: [
      "Led architecture & development of secure fintech platforms processing 10,000+ monthly transactions",
      "Architected OneAuth identity verification platform integrating DigiLocker & multiple KYC providers",
      "Designed consent-based digital wallet with encryption & regulatory compliance",
      "Implemented microservices architecture improving scalability and API response time",
      "Mentored developers and established cloud deployment best practices",
    ],
  },
  {
    period: "Feb 2021 – Jul 2023",
    role: "Senior Full Stack Developer",
    company: "Miniland Infraservices Pvt. Ltd.",
    location: "Mumbai",
    highlights: [
      "Built fractional investment platform with real-time ownership tracking",
      "Developed contract lifecycle system reducing document processing time by ~90%",
      "Designed high-performance REST APIs with optimized MongoDB queries",
      "Implemented automated invoicing and payment workflows",
    ],
  },
  {
    period: "Sep 2020 – Jan 2021",
    role: "Full Stack Developer Intern",
    company: "SettleFirst AssetsWorks Pvt. Ltd.",
    location: "Remote",
    highlights: [
      "Built responsive React components and REST APIs",
      "Assisted with payment gateway and messaging API integrations",
      "Contributed to feature development and authentication flows",
    ],
  },
];

export default function Experiences() {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const refs = useRef<(Element | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(index)) {
              setVisible((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20  dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <header className="mb-14">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white">
            Experience
          </h2>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Roles and responsibilities across fintech and SaaS platforms
          </p>
        </header>

        {/* Cards */}
        <div className="space-y-8">
          {experiences.map((exp, idx) => {
            const isVisible = visible.has(idx);

            return (
              <article
                key={idx}
                data-index={idx}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                className={`relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800
                  rounded-xl p-8 transition-all duration-700 ease-out
                  ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }
                `}
              >
                {/* Accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-l-xl" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {exp.company} • {exp.location}
                    </p>
                  </div>

                  <time className="text-sm font-medium text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                    {exp.period}
                  </time>
                </div>

                {/* Divider */}
                <div className="my-6 h-px bg-gray-200 dark:bg-gray-800" />

                {/* Highlights */}
                <ul className="space-y-3 text-gray-700 dark:text-gray-300 text-[15px] leading-7">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
