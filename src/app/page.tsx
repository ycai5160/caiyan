import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import ProjectSubflow from "@/components/ProjectSubflow";
import WebsiteSection from "@/components/WebsiteSection";
import SkillsSection from "@/components/SkillsSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main id="top">
      <div className="mx-auto w-full max-w-[680px] px-4 py-4 sm:px-6 sm:py-6 bg-white">
        <Nav />
        <Hero />
        <ProjectSubflow />
        <WebsiteSection />
        <SkillsSection />
        <SiteFooter />
      </div>
    </main>
  );
}
