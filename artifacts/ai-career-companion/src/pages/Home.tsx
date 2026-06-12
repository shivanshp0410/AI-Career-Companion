import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CareerPaths from "@/components/sections/CareerPaths";
import SkillsRoadmap from "@/components/sections/SkillsRoadmap";
import InterviewPrep from "@/components/sections/InterviewPrep";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <CareerPaths />
        <SkillsRoadmap />
        <InterviewPrep />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
