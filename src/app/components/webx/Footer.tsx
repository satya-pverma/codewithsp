// components/Footer.tsx
"use client";

import Link from "next/link";
import { Mail, Phone, Linkedin, Github, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-12 pb-8 md:pt-16 md:pb-10">

        {/* Main content - grid adapts to screen size */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 lg:gap-12">

          {/* Brand & short bio - takes more space on mobile */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Satya Prakash Verma
              </span>
            </Link>

            <p className="text-gray-400 mb-4 max-w-md text-base leading-relaxed">
              Senior Software Engineer • Full-Stack • Cloud Architecture • FinTech
            </p>

            <p className="text-sm text-gray-500 leading-relaxed">
              Building secure, scalable web applications with modern technologies.
            </p>

            {/* Social icons - moved here for mobile visibility */}
            <div className="flex items-center gap-5 mt-6 lg:mt-8">
              <a
                href="https://github.com/satya-pverma"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://x.com/satya_pverma"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/in/satya-prakash-verma-0075"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3 text-gray-400 text-base">
              <li>
                <Link href="/about" className="hover:text-indigo-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-indigo-400 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-indigo-400 transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 tracking-wide">
              Contact
            </h3>
            <ul className="space-y-4 text-gray-400 text-base">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a
                  href="mailto:satyaverma0075@gmail.com"
                  className="hover:text-indigo-400 transition-colors break-all"
                >
                  satyaverma0075@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a
                  href="tel:+919877744175"
                  className="hover:text-indigo-400 transition-colors"
                >
                  +91 98777 44175
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a
                  href="https://linkedin.com/in/satya-prakash-verma-0075"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-400 transition-colors"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {currentYear} Satya Prakash Verma. All rights reserved.</p>
          <p className="mt-2 text-gray-600">
            Built with Next.js, Tailwind CSS & passion in India
          </p>
        </div>
      </div>
    </footer>
  );
}