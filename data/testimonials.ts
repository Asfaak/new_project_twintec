export interface Testimonial {
  id: string
  name: string
  course: string
  image: string
  feedback: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Nuwan Bandara",
    course: "ICT Technician",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    feedback: "The practical training at TWINTEC helped me secure a job immediately after graduation. The instructors are experienced and supportive.",
    rating: 5
  },
  {
    id: "2",
    name: "Sanduni Perera",
    course: "Graphic Design",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    feedback: "I learned so much about design principles and Adobe tools. Now I run my own freelance design business!",
    rating: 5
  },
  {
    id: "3",
    name: "Kamal Wickramasinghe",
    course: "Automobile Technology",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    feedback: "The hands-on experience with real vehicles made all the difference. I'm now working at a leading automobile service center.",
    rating: 4
  },
  {
    id: "4",
    name: "Malini Fernando",
    course: "English Diploma",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    feedback: "My English skills improved dramatically. I passed my IELTS exam with a band score of 7.5 thanks to TWINTEC!",
    rating: 5
  }
]
