"use client";

import { useState } from "react";
import { 
  ExternalLink, 
  Github,
  ChevronRight,
  Calendar,
  Users,
  TrendingUp,
  Shield,
  Wallet,
  FileText,
  CheckCircle2,
  Layers
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiAmazon,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiFirebase,
} from "react-icons/si";

type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  impact: string[];
  technologies: {
    name: string;
    icon: any;
    color: string;
  }[];
  features: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  category: string;
  year: string;
  status: "Live" | "In Development" | "Completed";
  icon: any;
  gradient: string;
};

const projects: Project[] = [
  {
    id: "oneauth",
    title: "OneAuth",
    tagline: "API-based Identity Verification Platform",
    description: "Architected and developed a comprehensive identity verification platform that integrates with DigiLocker and multiple KYC providers. The platform streamlines the verification process with automated document validation, reducing verification time by 80%.",
    impact: [
      "Reduced verification time from 2-3 days to under 1 hour",
      "Integrated with DigiLocker for instant document retrieval",
      "Supports multiple KYC provider APIs for comprehensive verification",
      "Handles 10,000+ verifications monthly with 99.9% uptime"
    ],
    technologies: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "AWS Lambda", icon: SiAmazon, color: "#FF9900" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
    features: [
      "DigiLocker API integration for document verification",
      "Multi-KYC provider support with fallback mechanisms",
      "Real-time verification status tracking",
      "Automated document validation and OCR",
      "Secure data handling with end-to-end encryption",
      "RESTful API for seamless integration"
    ],
    metrics: [
      { label: "Verification Time", value: "80% Faster" },
      { label: "Monthly Verifications", value: "10,000+" },
      { label: "Uptime", value: "99.9%" }
    ],
    category: "Fintech",
    year: "2023 - Present",
    status: "Live",
    icon: Shield,
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: "nuvowallet",
    title: "NUVOWallet",
    tagline: "Secure Digital Wallet & Payment System",
    description: "Designed and built a secure fintech digital wallet platform with consent-based data sharing, payment processing, and regulatory compliance. The platform handles sensitive financial data with military-grade encryption and follows strict compliance standards.",
    impact: [
      "Processes 10,000+ transactions monthly",
      "End-to-end encryption for all sensitive data",
      "Consent management system for data privacy",
      "Real-time payment processing and notifications",
    ],
    technologies: [
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#000000" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "AWS", icon: SiAmazon, color: "#FF9900" },
    ],
    features: [
      "Multi-currency digital wallet system",
      "Payment gateway integrations (Razorpay, Stripe, Cashfree)",
      "Consent-based data sharing framework",
      "Transaction history and analytics dashboard",
      "Push notifications via WhatsApp Business API",
      "KYC and AML compliance built-in"
    ],
    metrics: [
      { label: "Monthly Transactions", value: "10,000+" },
      { label: "Security", value: "Military-grade" },
      { label: "Compliance", value: "100%" }
    ],
    category: "Fintech",
    year: "2023 - Present",
    status: "Live",
    icon: Wallet,
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: "miniland-brex",
    title: "Miniland-BREX",
    tagline: "Fractional Investment Platform",
    description: "Developed a revolutionary fractional investment platform that enables transparent asset ownership tracking for real-world assets. The platform features blockchain-ready architecture and provides real-time transaction management for investors.",
    impact: [
      "Enabled fractional ownership for bulk users",
      "Real-time asset tracking and transaction history",
      "Transparent ownership with blockchain-ready infrastructure",
      "Automated investment workflows and reporting"
    ],
    technologies: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
    features: [
      "Fractional asset ownership system",
      "Real-time portfolio tracking and analytics",
      "Blockchain-ready smart contract integration",
      "Automated dividend distribution",
      "Investment calculator and projections",
      "Secure investor dashboard with detailed reports"
    ],
    metrics: [
      { label: "Active Users", value: "1,000+" },
      { label: "Assets Tracked", value: "500+" },
      { label: "Uptime", value: "99.8%" }
    ],
    category: "Investment",
    year: "2021 - 2023",
    status: "Completed",
    icon: TrendingUp,
    gradient: "from-green-500 to-emerald-500"
  },
  {
    id: "contrato",
    title: "CONTRATO",
    tagline: "Contract & Cap Table Management Platform",
    description: "Built a comprehensive contract management and equity management platform that simplifies cap table management, investor relations, and legal documentation. The platform reduced document turnaround time by 90% through integrated e-KYC, e-Signatures, and e-Stamping.",
    impact: [
      "Reduced document processing time by 90%",
      "Integrated e-KYC, e-Signature, and e-Stamping",
      "Automated invoice generation and payment collection",
      "Legal services marketplace for startups"
    ],
    technologies: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#000000" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "AWS", icon: SiAmazon, color: "#FF9900" },
    ],
    features: [
      "Digital cap table management with equity tracking",
      "e-KYC integration for investor verification",
      "e-Signature workflows (DocuSign, Adobe Sign)",
      "e-Stamping for legal compliance",
      "Automated invoice generation and payment tracking",
      "Legal services marketplace",
      "Document repository with version control"
    ],
    metrics: [
      { label: "Time Saved", value: "90%" },
      { label: "Documents Processed", value: "5,000+" },
      { label: "Companies Served", value: "200+" }
    ],
    category: "Legal Tech",
    year: "2021 - 2023",
    status: "Completed",
    icon: FileText,
    gradient: "from-orange-500 to-red-500"
  }
];

const categories = ["All", "Fintech", "Investment", "Legal Tech"];

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-32 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Building scalable, secure, and innovative solutions that make a real impact
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                  : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-gray-900 dark:hover:border-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            const isExpanded = selectedProject === project.id;

            return (
              <div
                key={project.id}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Header */}
                <div className={`p-6 bg-gradient-to-r ${project.gradient} relative`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">
                            {project.title}
                          </h3>
                          <p className="text-white/80 text-sm">
                            {project.tagline}
                          </p>
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                      {project.status}
                    </span>
                  </div>

                  {/* Year */}
                  <div className="flex items-center gap-2 mt-4 text-white/80 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{project.year}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  {project.metrics && (
                    <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-lg font-bold text-gray-900 dark:text-white">
                            {metric.value}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-500">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => {
                        const TechIcon = tech.icon;
                        return (
                          <div
                            key={tech.name}
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg"
                          >
                            <TechIcon style={{ color: tech.color }} className="w-4 h-4" />
                            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                              {tech.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Expandable Features Section */}
                  <button
                    onClick={() => setSelectedProject(isExpanded ? null : project.id)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                  >
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {isExpanded ? "Hide Details" : "View Key Features"}
                    </span>
                    <ChevronRight 
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {/* Features List (Expandable) */}
                  {isExpanded && (
                    <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Key Features & Impact
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                          Business Impact
                        </h4>
                        <ul className="space-y-2">
                          {project.impact.map((impact, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <TrendingUp className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                              <span>{impact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
            <Layers className="w-12 h-12 text-gray-400" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Interested in working together?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Let's discuss how I can help bring your project to life
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:scale-105 transition-transform"
              >
                Get in Touch
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}