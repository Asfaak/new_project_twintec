import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CourseDetailHero } from "@/components/courses/course-detail-hero"
import { CourseDetailContent } from "@/components/courses/course-detail-content"
import { RelatedCourses } from "@/components/courses/related-courses"
import { courses } from "@/data/courses"

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const course = courses.find((c) => c.slug === slug)
  
  if (!course) {
    return {
      title: "Course Not Found | TWINTEC"
    }
  }

  return {
    title: `${course.title} | TWINTEC Vocational Training Institute`,
    description: course.description
  }
}

export function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug
  }))
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params
  const course = courses.find((c) => c.slug === slug)

  if (!course) {
    notFound()
  }

  const relatedCourses = courses
    .filter((c) => c.category === course.category && c.id !== course.id)
    .slice(0, 3)

  return (
    <>
      <Navbar />
      <main>
        <CourseDetailHero course={course} />
        <CourseDetailContent course={course} />
        {relatedCourses.length > 0 && <RelatedCourses courses={relatedCourses} />}
      </main>
      <Footer />
    </>
  )
}
