"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionTitle } from "@/components/shared/section-title"
import { CourseCard } from "@/components/shared/course-card"
import { courses } from "@/data/courses"

export function FeaturedCourses() {
  const featuredCourses = courses.slice(0, 6)

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Our Programs"
          title="Featured Courses"
          description="Discover our most popular vocational training programs designed to equip you with practical skills for the modern workforce."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/courses">
            <Button variant="outline" size="lg" className="group">
              View All Courses
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
