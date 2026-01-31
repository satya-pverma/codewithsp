// app/about/page.tsx
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Experiences from "../components/webx/Experience";
import Footer from "../components/webx/Footer";


export const metadata: Metadata = {
  title: "About | Satya Prakash",
  description: "Full-stack developer passionate about building beautiful, performant web experiences",
};

export default function ExperienceView() {
  return (
    <>
    <Navbar/>
    <Experiences/>
    <Footer/>
   
    
    </>
  );
}