"use client";

// components/Qualification.tsx
import React, { useEffect, useRef } from 'react';

type QualificationItem = {
  period: string;
  degree: string;
  institution: string;
  details: string;
  highlights: string[];
  isLeft: boolean;
};

const qualifications: QualificationItem[] = [
  {
    period: '2017 – 2021',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Lovely Professional University (LPU)',
    details:
      'CGPA: 8.56/10 • Relevant coursework: Full Stack Development, Python, Data Structures & Algorithms',
    highlights: [
      'Ranked in top 12% of the batch',
      'Minor in Data Science & Artificial Intelligence',
    ],
    isLeft: true,
  },
  {
    period: '2015 – 2017',
    degree: 'Senior Secondary (12th)',
    institution: 'RKCK College, Bihar',
    details: 'BSEB Board',
    highlights: ['Physics, Chemistry, Mathematics + Computer Science'],
    isLeft: false,
  },
  {
    period: '2014 – 2015',
    degree: 'Secondary (10th)',
    institution: 'Vidya Mandir, Forbesganj',
    details: 'CBSE Board • CGPA: 10/10',
    highlights: ['Perfect score in academics'],
    isLeft: true,
  },
];

const Qualification = () => {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    itemsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gray-50/70 dark:bg-gray-950/40">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Education & Qualifications
          </h2>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            My academic background and key achievements
          </p>
        </div>

        <div className="relative">
          {/* Vertical timeline line – visible on desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 transform -translate-x-1/2" />

          <div className="space-y-16 md:space-y-20">
            {qualifications.map((qual, index) => (
              <div
                key={index}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                className={`
                  relative flex flex-col md:flex-row md:items-center 
                  ${qual.isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} 
                  md:gap-8 group opacity-0 translate-y-8 transition-all duration-700 ease-out
                  [&.animate-in]:opacity-100 [&.animate-in]:translate-y-0
                `}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Left / Right side – date + title */}
                <div className={`md:w-5/12 ${qual.isLeft ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="inline-block md:block">
                    <time className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 tracking-wide">
                      {qual.period}
                    </time>
                    <h3 className="mt-1.5 text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {qual.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-gray-700 dark:text-gray-300">
                      {qual.institution}
                    </p>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {qual.details}
                    </p>
                  </div>
                </div>

                {/* Timeline dot – desktop only */}
                <div className="hidden md:flex md:w-12 md:h-12 rounded-full bg-indigo-600/90 border-4 border-white dark:border-gray-950 items-center justify-center flex-shrink-0 z-10 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <div className="w-4 h-4 rounded-full bg-white dark:bg-gray-950 shadow-inner" />
                </div>

                {/* Card with highlights */}
                <div className="md:w-5/12 mt-6 md:mt-0">
                  {/* Mobile date display */}
                  <div className="md:hidden mb-4">
                    <time className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                      {qual.period}
                    </time>
                  </div>

                  <div
                    className={`
                      bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 md:p-7 rounded-2xl 
                      shadow-md hover:shadow-xl border border-gray-200/70 dark:border-gray-700/60 
                      transition-all duration-300 group-hover:-translate-y-1 group-hover:border-indigo-500/30
                    `}
                  >
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4 md:hidden">
                      {qual.degree}
                    </h4>

                    <ul className="space-y-2.5 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {qual.highlights.map((point, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-indigo-500 mr-2.5 mt-1.5 flex-shrink-0">•</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation keyframes */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(2rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-in {
          animation: fadeInUp 0.8s forwards;
        }
      `}</style>
    </section>
  );
};

export default Qualification;