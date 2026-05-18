"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "@/components/shared/section-title"

const milestones = [
  {
    year: "2015",
    title: "Foundation",
    description: "TWINTEC was established with 3 courses and 50 students, focusing on ICT and basic technical training."
  },
  {
    year: "2017",
    title: "NVQ Accreditation",
    description: "Received National Vocational Qualification (NVQ) accreditation from TVEC, marking a milestone in quality education."
  },
  {
    year: "2019",
    title: "Campus Expansion",
    description: "Expanded to a new modern facility with state-of-the-art workshops and computer labs."
  },
  {
    year: "2021",
    title: "Industry Partnerships",
    description: "Established partnerships with leading companies for internships and job placements."
  },
  {
    year: "2023",
    title: "500+ Graduates",
    description: "Celebrated 500+ successful graduates, with 90% employment rate within 6 months of graduation."
  },
  {
    year: "2025",
    title: "New Programs",
    description: "Launched new programs in Web Development and Digital Marketing to meet growing industry demands."
  }
]

export function Timeline() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Our Journey"
          title="Milestones"
          description="A look at the key moments that have shaped TWINTEC into the institution it is today."
        />
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />
          
          {/* Timeline Items */}
          <div className="space-y-8 md:space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full mb-2">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-sm -translate-x-1/2" />
                
                {/* Empty Space for Alternating Layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
