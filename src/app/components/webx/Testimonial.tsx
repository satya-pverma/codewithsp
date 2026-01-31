// components/Testimonials.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string; // placeholder URL or /images/avatar-1.png etc.
  text: string;
  rating: number;
  projectType: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Founder",
    company: "FinSecure Pvt Ltd",
    avatar: "https://i.pravatar.cc/150?img=32",
    text: "Satya delivered an exceptional payment gateway integration with Razorpay and Stripe. The system is fast, secure, and handles high transaction volumes without any issues. Highly recommended for fintech projects.",
    rating: 5,
    projectType: "Payment Gateway Integration"
  },
  {
    id: 2,
    name: "Priya Mehta",
    role: "Product Manager",
    company: "EduTech Solutions",
    avatar: "https://i.pravatar.cc/150?img=44",
    text: "Outstanding full-stack development work on our learning platform. Clean code, great performance, and excellent communication throughout. Delivered ahead of schedule.",
    rating: 5,
    projectType: "Complete Full-Stack Application"
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "CTO",
    company: "ContractZen",
    avatar: "https://i.pravatar.cc/150?img=68",
    text: "Satya built our entire contract management system with e-KYC, e-Signature (DocuSign + Adobe), and DigiLocker integration. Reduced turnaround time dramatically. True professional.",
    rating: 5,
    projectType: "e-KYC + e-Signature Platform"
  },
  {
    id: 4,
    name: "Anjali Kapoor",
    role: "Marketing Head",
    company: "GrowEasy Digital",
    avatar: "https://i.pravatar.cc/150?img=48",
    text: "Needed a fast, SEO-optimized static site for our product launch. Satya delivered a beautiful Next.js static site with perfect performance scores and lightning-fast load times.",
    rating: 5,
    projectType: "Static / Marketing Website"
  },
  {
    id: 5,
    name: "Arjun Patel",
    role: "Founder",
    company: "InvestFraction",
    avatar: "https://i.pravatar.cc/150?img=55",
    text: "The fractional investment platform he built is rock-solid — real-time updates, secure transactions, and scalable backend. Very satisfied with the end result.",
    rating: 5,
    projectType: "Real-time Investment Platform"
  },
  {
    id: 6,
    name: "Neha Gupta",
    role: "Operations Lead",
    company: "SignSwift",
    avatar: "https://i.pravatar.cc/150?img=67",
    text: "Integrated multiple e-Signature providers and automated document workflows perfectly. Saved our team hours every day. Great attention to security and compliance.",
    rating: 5,
    projectType: "Document Automation & e-Sign"
  },
  {
    id: 7,
    name: "Rohan Desai",
    role: "CEO",
    company: "WalletNow",
    avatar: "https://i.pravatar.cc/150?img=41",
    text: "Satya created a secure digital wallet system with consent management and end-to-end encryption. The architecture is clean and future-proof. Outstanding work.",
    rating: 5,
    projectType: "Digital Wallet & Security"
  },
  {
    id: 8,
    name: "Sneha Reddy",
    role: "Tech Lead",
    company: "VerifyFast",
    avatar: "https://i.pravatar.cc/150?img=59",
    text: "OneAuth identity verification platform he built with DigiLocker integration is flawless. Reduced manual verification effort by more than 75%. Very impressive.",
    rating: 5,
    projectType: "Identity Verification (KYC)"
  },
  {
    id: 9,
    name: "Karan Malhotra",
    role: "Director",
    company: "LegalHub India",
    avatar: "https://i.pravatar.cc/150?img=62",
    text: "Excellent full-stack work on our legal services marketplace — clean UI, robust APIs, and great performance even with high traffic. Pleasure to work with.",
    rating: 5,
    projectType: "Marketplace Platform"
  },
  {
    id: 10,
    name: "Meera Iyer",
    role: "Co-founder",
    company: "QuickPay Solutions",
    avatar: "https://i.pravatar.cc/150?img=33",
    text: "Satya handled complex multi-gateway payment integration (Razorpay + Cashfree + Stripe) flawlessly. Zero downtime during launch. Truly reliable developer.",
    rating: 5,
    projectType: "Multi-Payment Gateway Integration"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 10000); // pause auto-scroll for 10s after manual interaction
  };

  return (
    <section className="py-20 md:py-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
            What Clients Say
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Real feedback from founders, CTOs, and product leaders I've worked with
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Carousel container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="min-w-full px-4 sm:px-8"
                >
                  <div className="bg-white dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl p-8 md:p-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/30"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                            {t.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                          Anonymous  {/* {t.role} @ {t.company} */}
                          </p>
                        </div>
                      </div>
                      <div className="flex text-yellow-400">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                    </div>

                    <div className="relative">
                      <Quote className="absolute -top-2 -left-2 w-10 h-10 text-indigo-200 dark:text-indigo-900/40 opacity-50" />
                      <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed pl-8 italic">
                        "{t.text}"
                      </p>
                    </div>

                    <div className="mt-6 inline-block px-4 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                      {t.projectType}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots navigation */}
          <div className="flex justify-center mt-10 gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${i === activeIndex
                    ? "bg-indigo-600 scale-125 shadow-md"
                    : "bg-gray-300 dark:bg-gray-700 hover:bg-indigo-400"}
                `}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}