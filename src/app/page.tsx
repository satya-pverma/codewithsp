"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import Footer from "./components/webx/Footer";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
    <Navbar/>
    <HomePage/>
    <Footer/>
    </>
  );
}