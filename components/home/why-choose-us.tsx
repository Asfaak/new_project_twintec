"use client"

import { Wrench, Users, Target, Calendar, Briefcase, Building2 } from "lucide-react"
import { SectionTitle } from "@/components/shared/section-title"
import { FeatureCard } from "@/components/shared/feature-card"

const features = [
  {
    icon: Wrench,
    title: "Practical Learning",
    description: "Hands-on training with real equipment and projects that prepare you for the workplace."
  },
  {
    icon: Users,
    title: "Experienced Instructors",
    description: "Learn from industry professionals with years of practical experience in their fields."
  },
  {
    icon: Target,
    title: "Industry Focused",
    description: "Curriculum designed in collaboration with industry partners to meet market demands."
  },
  {
    icon: Calendar,
    title: "Flexible Schedules",
    description: "Morning, afternoon, and weekend batches to fit your lifestyle and commitments."
  },
  {
    icon: Briefcase,
    title: "Career Opportunities",
    description: "Job placement assistance and industry connections to kickstart your career."
  },
  {
    icon: Building2,
    title: "Modern Facilities",
    description: "State-of-the-art workshops and labs equipped with the latest technology."
  }
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Why TWINTEC"
          title="Why Choose Us"
          description="We provide quality vocational education that transforms lives and builds careers. Here's what sets us apart."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
