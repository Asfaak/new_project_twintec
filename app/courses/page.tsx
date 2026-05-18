import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CoursesHero } from "@/components/courses/courses-hero"
import { CoursesGrid } from "@/components/courses/courses-grid"

export const metadata: Metadata = {
  title: "Courses | TWINTEC Vocational Training Institute",
  description: "Explore our diverse range of vocational training courses including ICT, Automobile Technology, Electrical Installation, Graphic Design, and more."
}

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main>
        <CoursesHero />
        <CoursesGrid />
      </main>
      <Footer />
    </>
  )
}
