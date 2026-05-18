"use client"

import { SectionTitle } from "@/components/shared/section-title"
import { CourseCard } from "@/components/shared/course-card"
import type { Course } from "@/data/courses"

interface RelatedCoursesProps {
  courses: Course[]
}

export function RelatedCourses({ courses }: RelatedCoursesProps) {
  return (
    <section className="py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Similar Programs"
          title="Related Courses"
          description="Explore other courses in the same category that might interest you."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
