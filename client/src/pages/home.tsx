import { Navbar } from "../components/navbar";
import { HeroSection } from "../components/hero-section";
import { AboutSection } from "../components/about-section";
import { ServicesSection } from "../components/services-section";
import { BookAnyoneSection } from "../components/book-anyone-section";
import { WorkSection } from "../components/work-section";
import { ReviewsSection } from "../components/reviews-section";
import { ContactSection } from "../components/contact-section";
import { Footer } from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <BookAnyoneSection />
      <WorkSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
