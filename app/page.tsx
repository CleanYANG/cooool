import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { FutureSection } from "@/components/future-section";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { WorksGallery } from "@/components/works-gallery";

export default function Home() {
  return (
    <main className="min-h-screen text-[var(--foreground)]">
      <Navbar />
      <Hero />
      <AboutSection />
      <WorksGallery />
      <FutureSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
