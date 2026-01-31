// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Code2, Sparkles, Coffee, Github, Linkedin, Mail } from "lucide-react";
import AboutPage from "../components/AboutPage";
import Navbar from "../components/Navbar";
import Qualification from "../components/webx/Qualification";
import ProjectsShowcase from "../components/webx/Projects";
import Footer from "../components/webx/Footer";

export const metadata: Metadata = {
  title: "About | Satya Prakash",
  description: "Full-stack developer passionate about building beautiful, performant web experiences",
};

export default function ProjectView() {
  return (
    <>
    <Navbar/>
    <ProjectsShowcase/>
    <Footer/>
   
    
    </>
  );
}