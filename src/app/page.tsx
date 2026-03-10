import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { Labs } from "@/components/sections/Labs";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <AboutSection compact />
      <Labs compact />
      <Services compact showFilter />
      <Testimonials compact />
      <CTA />
    </div>
  );
}
