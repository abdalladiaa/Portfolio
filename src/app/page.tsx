import { existsSync } from "node:fs";
import { join } from "node:path";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { portfolioData } from "@/userData/portfolio-data";

export default async function Home() {
  const localImages = portfolioData.projects
    .map((project) => project.image)
    .filter((image): image is string =>
      image !== null && existsSync(join(process.cwd(), "public", image)),
    );

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About/>
      <Skills/>
      <Expertise />
      <Projects localImages={localImages} />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
