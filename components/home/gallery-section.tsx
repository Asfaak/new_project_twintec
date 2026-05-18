"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { SectionTitle } from "@/components/shared/section-title"

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    alt: "Modern classroom session",
    span: "col-span-2 row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
    alt: "Electrical workshop",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    alt: "Computer lab",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80",
    alt: "Students collaborating",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=600&q=80",
    alt: "Automobile workshop",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    alt: "Practical training session",
    span: "col-span-2 row-span-1"
  }
]

export function GallerySection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionTitle
          subtitle="Our Campus"
          title="Life at TWINTEC"
          description="Take a glimpse into our modern facilities, workshops, and the vibrant learning environment we provide."
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-background text-sm font-medium">{image.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
