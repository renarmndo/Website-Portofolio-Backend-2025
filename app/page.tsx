"use client";
import HomePage from "@/components/Homepage";
import About from "@/components/About";
import Projects from "@/components/Skills";
// import MySkills from "@/components/Skills";
import AutoScrollSkills from "@/components/mySkillsLogo";
import MyProjects from "@/components/Projects";
import ContactUs from "@/components/Contack";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HomePage />
      <About />
      <Projects />
      <AutoScrollSkills />
      <MyProjects />
      <ContactUs />
      <Footer />
    </>
  );
}
