"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Monitor, Wrench, Wifi, Users, Car, Palette } from "lucide-react"
import { SectionTitle } from "@/components/shared/section-title"
import { Card, CardContent } from "@/components/ui/card"

const facilities = [
  {
    icon: Monitor,
    title: "Computer Labs",
    description: "Modern computer labs equipped with the latest software and hardware for ICT training.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80"
  },
  {
    icon: Wrench,
    title: "Electrical Workshop",
    description: "Fully equipped electrical workshop for hands-on training in wiring and installation.",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80"
  },
  {
    icon: Car,
    title: "Automobile Workshop",
    description: "Comprehensive automobile workshop with real vehicles for practical training.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80"
  },
  {
    icon: Palette,
    title: "Design Studio",
    description: "Creative studio with high-end computers and design software for graphic design courses.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80"
  },
  {
    icon: Wifi,
    title: "Smart Classrooms",
    description: "Air-conditioned classrooms with projectors, Wi-Fi, and modern teaching aids.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80"
  },
  {
    icon: Users,
    title: "Library & Study Area",
    description: "Well-stocked library with reference materials, journals, and quiet study spaces.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80"
  }
]

export function Facilities() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Our Facilities"
          title="World-Class Infrastructure"
          description="Our modern facilities are designed to provide the best learning environment for practical, hands-on training."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="group h-full overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border/50">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
                      <facility.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{facility.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
