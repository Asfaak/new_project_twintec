"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Testimonial } from "@/data/testimonials"

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < testimonial.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          
          <div className="relative mb-4">
            <Quote className="absolute -top-1 -left-1 w-8 h-8 text-primary/10" />
            <p className="text-muted-foreground leading-relaxed pl-6">
              {testimonial.feedback}
            </p>
          </div>
          
          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
              <p className="text-xs text-muted-foreground">{testimonial.course}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
