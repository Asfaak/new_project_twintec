import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { AboutHero } from "@/components/about/about-hero"
import { MissionVision } from "@/components/about/mission-vision"
import { Timeline } from "@/components/about/timeline"
import { Facilities } from "@/components/about/facilities"
import { Instructors } from "@/components/about/instructors"

export const metadata: Metadata = {
  title: "About Us | TWINTEC Vocational Training Institute",
  description: "Learn about TWINTEC's history, mission, and commitment to providing quality vocational education in Sri Lanka."
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <MissionVision />
        <Timeline />
        <Facilities />
        <Instructors />
      </main>
      <Footer />
    </>
  )
}
