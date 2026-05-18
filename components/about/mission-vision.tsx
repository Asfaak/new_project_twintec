"use client"

import { motion } from "framer-motion"
import { Target, Eye, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide accessible, high-quality vocational training that equips students with practical skills, industry knowledge, and professional attitudes needed for successful careers in their chosen fields."
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To become Sri Lanka's leading vocational training institute, recognized for producing skilled professionals who contribute to national development and meet international standards of excellence."
  },
  {
    icon: Award,
    title: "Our Values",
    description: "Excellence in education, practical learning, industry relevance, student success, integrity, and continuous improvement guide everything we do at TWINTEC."
  }
]

export function MissionVision() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Institute History */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
          >
            Our Story
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted-foreground leading-relaxed mb-4"
          >
            Founded in 2015, TWINTEC Vocational Training Institute began with a simple mission: 
            to provide practical, industry-relevant education to Sri Lankan youth seeking to build 
            meaningful careers in technical fields.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground leading-relaxed"
          >
            Over the years, we have grown from a small training center to a comprehensive institute 
            offering diverse vocational programs. Today, we proudly serve hundreds of students annually, 
            with a track record of successful graduates working across various industries.
          </motion.p>
        </div>
        
        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
