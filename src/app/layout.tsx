// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Satya Prakash Verma | Senior Full-Stack Engineer | FinTech & Cloud",
    template: "%s | Satya Prakash Verma"
  },
  description:
    "Senior Software Engineer specializing in Full-Stack Development (React, Next.js, Node.js), AWS/GCP Cloud Architecture, Payment Gateway Integration, DigiLocker, e-KYC, e-Signature and secure FinTech solutions.",
  keywords: [
    "Satya Prakash Verma",
    "Full Stack Developer",
    "Senior Software Engineer",
    "FinTech Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "AWS Developer",
    "Payment Gateway Integration",
    "DigiLocker Integration",
    "e-KYC Developer",
    "e-Signature API",
    "React Developer India",
    "Freelancer",
    "Freelance MERN Stack",
    "AWS Serverless & Scalable APIs",
    "React & Node.js",
    "Freelance MERN Stack Developer",
    "Fintech, Payments & KYC",
    "Senior MERN Stack Developer",
    "Bihar Full Stack Developer",
    "Patna Software Engineer"
  ].join(", "),
  authors: [{ name: "Satya Prakash Verma", url: "https://yourdomain.com" }],
  creator: "Satya Prakash Verma",
  publisher: "Satya Prakash Verma",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  alternates: {
    canonical: "https://yourdomain.com"
  },
  openGraph: {
    title: "Satya Prakash Verma – Senior Full-Stack & FinTech Engineer",
    description:
      "Expert in MERN/Next.js, AWS serverless, payment integrations (Razorpay, Stripe), DigiLocker, e-KYC, e-Sign and scalable fintech applications.",
    url: "https://yourdomain.com",
    siteName: "Satya Prakash Verma Portfolio",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg", // 1200×630 recommended
        width: 1200,
        height: 630,
        alt: "Satya Prakash Verma – Full Stack Developer"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Satya Prakash Verma | Full-Stack • FinTech • Cloud Engineer",
    description:
      "Building secure, scalable web & fintech solutions with React, Next.js, Node.js, AWS & modern integrations.",
    images: ["https://yourdomain.com/twitter-image.jpg"]
  },
  verification: {
    google: "your-google-verification-code-here"
    // yandex, bing, etc. if needed
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://yourdomain.com" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
