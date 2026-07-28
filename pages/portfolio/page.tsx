import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import DatruqSection from "@/components/datruq-section"
import ReviewsSection from "@/components/reviews-section"
import ServicesSection from "@/components/services-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <DatruqSection />
      <ReviewsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
