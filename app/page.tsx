import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedCourses } from "@/components/home/featured-courses"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { StatisticsSection } from "@/components/home/statistics-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { GallerySection } from "@/components/home/gallery-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCourses />
        <WhyChooseUs />
        <StatisticsSection />
        <TestimonialsSection />
        <GallerySection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
