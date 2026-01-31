// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Code2, Sparkles, Coffee, Github, Linkedin, Mail } from "lucide-react";
import SkillsShowcase from "./webx/Skills";
import Qualification from "./webx/Qualification";

export const metadata: Metadata = {
  title: "About | Satya Prakash",
  description: "Full-stack developer passionate about building beautiful, performant web experiences",
};

export default function AboutPage() {
  return (
    <>
        
    <main className="relative min-h-screen  text-white">
      {/* Background subtle pattern */}
      <div className="" />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Hero Section */}
        <section className="mb-24 md:mb-32">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
              Hello Client 👋
            </p>

            <h1 className="mb-6 bg-gradient-to-r from-gray-400 via-indigo-600 to-purple-200 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl lg:text-7xl">
              Satya Prakash
            </h1>

            <p className="mb-8 text-xl text-slate-600 md:text-2xl">
              Full-Stack Developer crafting modern web experiences with clean code & great design
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 font-medium text-white shadow-lg shadow-indigo-900/30 transition-all hover:bg-indigo-500 hover:shadow-indigo-700/40 hover:scale-[1.02] active:scale-95"
              >
                Let's talk
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="https://github.com/satya-pverma"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-6 py-3.5 font-medium text-slate-300 backdrop-blur-sm transition-all hover:border-slate-500 hover:bg-slate-700/50 hover:text-white"
              >
                <Github className="h-4.5 w-4.5" />
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Two-column layout - About + Image */}
        <section className="mb-24 grid gap-16 md:grid-cols-2 md:items-center md:gap-20">
          {/* Left - Text */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Turning ideas into reality
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                I'm a passionate full-stack developer from Patna, India, who loves building products that are fast, beautiful, and meaningful.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-full bg-indigo-500/20 p-3 text-indigo-400">
                  <Code2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Clean & Modern Code</h3>
                  <p className="text-slate-400">
                    TypeScript, Next.js, Tailwind, React — I write code that's maintainable and scalable.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-full bg-purple-500/20 p-3 text-purple-400">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Pixel-perfect Design</h3>
                  <p className="text-slate-400">
                    Strong eye for UI/UX — I care about animations, micro-interactions and delightful experiences.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-full bg-amber-500/20 p-3 text-amber-400">
                  <Coffee className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Coffee-powered</h3>
                  <p className="text-slate-400">
                    Usually 3+ cups a day while solving the world's problems... one component at a time.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Image / Illustration */}
          <div className="relative mx-auto w-full max-w-md md:mx-0">
            <div className="aspect-square overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl shadow-black/40">
              {/* Replace with your real photo or cool illustration */}
              <Image
                src="/image.png" // ← change this path!
                alt="Satya Prakash"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
            </div>

            {/* Floating badges / accents */}
            <div className="absolute -right-6 -top-6 rotate-6 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 px-5 py-3 text-sm font-bold shadow-xl">
              Available for work
            </div>
          </div>
        </section>

        {/* Social & Contact Call-to-action */}
        <section className="text-center">
          <h2 className="mb-8 bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
            Let's create something amazing together
          </h2>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/satya-prakash-verma-0075/"
              target="_blank"
              className="flex items-center gap-2 rounded-lg bg-slate-800/60 px-6 py-3 text-slate-200 transition-colors hover:bg-slate-700 hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </a>

            <a
              href="mailto:satyaverma0075@gmail.com"
              className="flex items-center gap-2 rounded-lg bg-indigo-600/80 px-8 py-4 font-medium text-white shadow-lg shadow-indigo-900/30 transition-all hover:bg-indigo-600 hover:shadow-indigo-700/40 hover:scale-105"
            >
              <Mail className="h-5 w-5" />
              Get in touch
            </a>
          </div>
        </section>
       
      </div>
      <Qualification/>
       <SkillsShowcase/>
    </main>
    </>
  );
}