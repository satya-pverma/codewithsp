
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Code2, 
  Terminal,
  Braces,
  Sparkles,
  Zap,
  Rocket
} from "lucide-react";
import Footer from "./webx/Footer";
import Testimonials from "./webx/Testimonial";

export default function HomePage() {
    const [mounted, setMounted] = useState(false);
    const [activeCode, setActiveCode] = useState(0);

    const codeSnippets = [
        { lang: "TypeScript", code: "const build = () => {\n  return 'amazing apps';\n};" },
        { lang: "React", code: "export default function App() {\n  return <Future />;\n};" },
        { lang: "Node.js", code: "app.listen(3000, () => {\n  console.log('Ready!');\n});" }
    ];

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => {
            setActiveCode((prev) => (prev + 1) % codeSnippets.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Animated gradient background */}
                <div className="absolute inset-0 " />

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }}
                />

                {/* Floating orbs */}
                <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />

                {/* Content */}
                <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left side - Text content */}
                        <div className="text-center lg:text-left">
                            {/* Status badge */}
                            <div
                                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                </span>
                                <span className="text-sm font-medium text-emerald-300">Available for opportunities</span>
                            </div>

                            {/* Main heading */}
                            <h1
                                className={`text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 tracking-tight leading-none">
                                    Hi, I'm
                                </span>
                                <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight leading-none">
                                    Satya Prakash
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <p
                                className={`text-xl md:text-2xl text-slate-600 mb-6 leading-relaxed transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                Full-Stack Developer & UI/UX Enthusiast
                            </p>

                            {/* Description */}
                            <p
                                className={`text-base md:text-lg text-slate-900 mb-8 leading-relaxed transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                Crafting exceptional digital experiences with modern technologies.
                                Passionate about building scalable applications and beautiful user interfaces.
                            </p>

                            {/* CTA buttons */}
                            <div
                                className={`flex flex-col sm:flex-row gap-4 lg:justify-start justify-center mb-8 transition-all duration-700 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <Link
                                    href="/projects"
                                    className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        View My Work
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </Link>

                                <Link
                                    href="/contact"
                                    className="group px-8 py-4 bg-slate-600 hover:bg-blue-600 text-white border border-white/10 hover:border-white/20 rounded-xl font-semibold backdrop-blur-sm transition-all duration-300"
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        Get in Touch
                                        <svg className="w-5 h-5 group-hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </span>
                                </Link>
                            </div>

                            {/* Tech stack */}
                            <div
                                className={`transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-4">
                                    Tech Stack
                                </p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                                    {[
                                        "React",
                                        "Next.js",
                                        "TypeScript",
                                        "JavaScript",
                                        "Python",
                                        "Node.js",
                                        "Tailwind CSS",
                                        "Bootstrap",
                                        "MongoDB",
                                        "AWS"
                                    ].map((tech, index) => (
                                        <span
                                            key={tech}
                                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-800 rounded-lg border border-white/10 hover:border-indigo-500/50 hover:text-indigo-900 transition-all duration-300 cursor-default backdrop-blur-sm text-sm font-medium"
                                            style={{
                                                animationDelay: `${index * 50}ms`
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right side - Interactive Code Terminal */}
                        <div
                            className={`flex justify-center lg:justify-end transition-all duration-700 delay-600 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                }`}
                        >
                            <div className="relative group w-full max-w-[500px]">
                                {/* Glow effect */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>

                                {/* Terminal Container */}
                                <div className="relative bg-slate-900/90 backdrop-blur-xl rounded-2xl border border-slate-800/50 overflow-hidden shadow-2xl">
                                    {/* Terminal Header */}
                                    <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                        </div>
                                        <div className="flex-1 text-center">
                                            <span className="text-xs text-slate-500 font-mono">~/satya-portfolio</span>
                                        </div>
                                    </div>

                                    {/* Terminal Body */}
                                    <div className="p-6 space-y-6 min-h-[400px]">
                                        {/* Code Editor */}
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                                <Terminal className="w-4 h-4" />
                                                <span className="font-mono">{codeSnippets[activeCode].lang}</span>
                                            </div>
                                            
                                            <pre className="font-mono text-sm text-slate-300 leading-relaxed">
                                                <code>{codeSnippets[activeCode].code}</code>
                                            </pre>
                                        </div>

                                        {/* Animated Stats */}
                                        <div className="space-y-3 pt-6 border-t border-slate-800/50">
                                            {[
                                                { icon: Code2, label: "Clean Code", value: "100%" },
                                                { icon: Zap, label: "Performance", value: "A+" },
                                                { icon: Rocket, label: "Deployment", value: "CI/CD" }
                                            ].map((stat, idx) => {
                                                const Icon = stat.icon;
                                                return (
                                                    <div key={idx} className="flex items-center justify-between text-sm">
                                                        <div className="flex items-center gap-3">
                                                            <Icon className="w-4 h-4 text-indigo-400" strokeWidth={2} />
                                                            <span className="text-slate-400">{stat.label}</span>
                                                        </div>
                                                        <span className="text-slate-300 font-semibold">{stat.value}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Floating badges */}
                                        <div className="flex flex-wrap gap-2 pt-4">
                                            {["React", "TypeScript", "Next.js"].map((tech) => (
                                                <span 
                                                    key={tech}
                                                    className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-medium rounded-md border border-indigo-500/20"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom accent */}
                                    <div className="h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"></div>
                                </div>

                                {/* Decorative elements */}
                                <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-slate-700 uppercase tracking-wider">Scroll Down</span>
                        <svg className="w-6 h-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div> */}
            </section>

            {/* Featured Section */}
            <section className="bg-slate-100  py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-4">
                            What I Do
                        </h2>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                            Specialized in building modern web applications with focus on performance and user experience
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
                                title: "Frontend Development",
                                description: "Building responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks"
                            },
                            {
                                icon: "M5 12h14M12 5l7 7-7 7",
                                title: "Backend Development",
                                description: "Creating robust APIs and server-side solutions with Node.js, Express, and various databases"
                            },
                            {
                                icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
                                title: "UI/UX Design",
                                description: "Designing intuitive and beautiful interfaces that users love to interact with"
                            }
                        ].map((service, index) => (
                            <div
                                key={index}
                                className="group p-8 bg-slate-800 hover:bg-slate-800 border border-slate-700/50 hover:border-indigo-500/50 rounded-2xl transition-all duration-300 backdrop-blur-sm"
                            >
                                <div className="w-14 h-14 bg-indigo-500/10 group-hover:bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 transition-colors">
                                    <svg className="w-7 h-7 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-slate-50 py-24 ">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "50+", label: "Projects Completed" },
                            { number: "30+", label: "Happy Clients" },
                            { number: "5+", label: "Years Experience" },
                            { number: "100%", label: "Client Satisfaction" }
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-slate-400 uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <Testimonials/>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-indigo-600 to-purple-600 py-24">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Let's Work Together
                    </h2>
                    <p className="text-lg md:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                        Have a project in mind? Let's create something amazing together.
                        I'm always open to discussing new opportunities.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                    >
                        Start a Project
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </section>
          
        </>
    );
}