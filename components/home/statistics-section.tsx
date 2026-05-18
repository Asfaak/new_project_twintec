"use client"

import { GraduationCap, BookOpen, Users, Star } from "lucide-react"
import { StatCounter } from "@/components/shared/stat-counter"

const stats = [
  {
    icon: GraduationCap,
    value: 500,
    suffix: "+",
    label: "Students Trained"
  },
  {
    icon: BookOpen,
    value: 20,
    suffix: "+",
    label: "Courses Offered"
  },
  {
    icon: Users,
    value: 15,
    suffix: "+",
    label: "Expert Instructors"
  },
  {
    icon: Star,
    value: 95,
    suffix: "%",
    label: "Satisfaction Rate"
  }
]

export function StatisticsSection() {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <StatCounter
                icon={stat.icon}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        section :global(.text-foreground) {
          color: white;
        }
        section :global(.text-muted-foreground) {
          color: rgba(255, 255, 255, 0.8);
        }
        section :global(.bg-primary\\/10) {
          background-color: rgba(255, 255, 255, 0.15);
        }
        section :global(.text-primary) {
          color: white;
        }
      `}</style>
    </section>
  )
}
