"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Linkedin, Mail } from "lucide-react"
import { SectionTitle } from "@/components/shared/section-title"
import { Card, CardContent } from "@/components/ui/card"

const instructors = [
  {
    name: "Mr. Kasun Perera",
    role: "ICT Department Head",
    specialization: "Network Administration & Security",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
  },
  {
    name: "Mr. Sunil Fernando",
    role: "Automobile Technology Head",
    specialization: "Automotive Engineering",
    experience: "18 years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
  },
  {
    name: "Mr. Chaminda Silva",
    role: "Senior Instructor",
    specialization: "Electrical Installation",
    experience: "15 years",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
  },
  {
    name: "Ms. Dilini Jayawardena",
    role: "Design Department Head",
    specialization: "Graphic Design & UI/UX",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
  },
  {
    name: "Ms. Sarah Williams",
    role: "Senior Instructor",
    specialization: "English Language & IELTS",
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
  },
  {
    name: "Mr. Ashan De Silva",
    role: "Instructor",
    specialization: "Web Development",
    experience: "6 years",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80"
  }
]

export function Instructors() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Our Team"
          title="Meet Our Instructors"
          description="Learn from experienced professionals who bring real-world expertise to every lesson."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="group h-full overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border/50">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Links */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={`${instructor.name}'s LinkedIn`}
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={`Email ${instructor.name}`}
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <CardContent className="p-5 text-center">
                  <h3 className="font-semibold text-lg text-foreground mb-1">{instructor.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{instructor.role}</p>
                  <p className="text-sm text-muted-foreground">{instructor.specialization}</p>
                  <p className="text-xs text-muted-foreground mt-1">{instructor.experience} experience</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
