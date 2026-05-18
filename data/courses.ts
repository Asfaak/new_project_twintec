export interface Course {
  id: string
  title: string
  slug: string
  category: string
  duration: string
  fees: string
  description: string
  image: string
  instructor: string
  instructorImage: string
  schedule: string
  requirements: string[]
  certification: string
  syllabus: { title: string; topics: string[] }[]
}

export const courses: Course[] = [
  {
    id: "1",
    title: "ICT Technician",
    slug: "ict-technician",
    category: "Information Technology",
    duration: "6 Months",
    fees: "LKR 45,000",
    description: "Master computer hardware, networking, and software troubleshooting skills. Learn to diagnose and repair computer systems, set up networks, and provide technical support.",
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&q=80",
    instructor: "Mr. Kasun Perera",
    instructorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    schedule: "Monday - Friday, 9:00 AM - 12:00 PM",
    requirements: ["Basic computer knowledge", "O/L qualification", "Age 18+"],
    certification: "NVQ Level 4 Certificate in ICT",
    syllabus: [
      { title: "Computer Hardware Fundamentals", topics: ["PC components", "Assembly & disassembly", "Troubleshooting"] },
      { title: "Operating Systems", topics: ["Windows installation", "Linux basics", "System configuration"] },
      { title: "Networking Essentials", topics: ["Network topologies", "TCP/IP", "Router & switch configuration"] },
      { title: "Software Support", topics: ["Software installation", "Virus removal", "Data backup"] }
    ]
  },
  {
    id: "2",
    title: "Automobile Technology",
    slug: "automobile-technology",
    category: "Automotive",
    duration: "12 Months",
    fees: "LKR 85,000",
    description: "Comprehensive training in modern vehicle systems including engine mechanics, electrical systems, and diagnostic techniques for petrol and diesel vehicles.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
    instructor: "Mr. Sunil Fernando",
    instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    schedule: "Monday - Saturday, 8:00 AM - 2:00 PM",
    requirements: ["O/L Mathematics & Science", "Physical fitness", "Age 17+"],
    certification: "NVQ Level 5 Certificate in Automobile Technology",
    syllabus: [
      { title: "Engine Systems", topics: ["Petrol engines", "Diesel engines", "Engine rebuilding"] },
      { title: "Electrical Systems", topics: ["Starting systems", "Charging systems", "Lighting"] },
      { title: "Transmission", topics: ["Manual gearbox", "Automatic transmission", "Clutch systems"] },
      { title: "Diagnostics", topics: ["OBD scanning", "Fault finding", "Modern vehicle electronics"] }
    ]
  },
  {
    id: "3",
    title: "Electrical Installation",
    slug: "electrical-installation",
    category: "Electrical",
    duration: "8 Months",
    fees: "LKR 55,000",
    description: "Learn residential and industrial electrical wiring, safety standards, and installation practices. Includes practical training on real-world projects.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
    instructor: "Mr. Chaminda Silva",
    instructorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    schedule: "Tuesday - Saturday, 9:00 AM - 1:00 PM",
    requirements: ["O/L qualification", "Basic math skills", "Age 18+"],
    certification: "NVQ Level 4 Certificate in Electrical Installation",
    syllabus: [
      { title: "Electrical Fundamentals", topics: ["Ohm's law", "Circuit analysis", "Safety procedures"] },
      { title: "Residential Wiring", topics: ["House wiring", "DB installation", "Earthing systems"] },
      { title: "Industrial Wiring", topics: ["Three-phase systems", "Motor controls", "PLC basics"] },
      { title: "Regulations", topics: ["SLSI standards", "Safety codes", "Testing procedures"] }
    ]
  },
  {
    id: "4",
    title: "Graphic Design",
    slug: "graphic-design",
    category: "Design",
    duration: "4 Months",
    fees: "LKR 35,000",
    description: "Master Adobe Creative Suite including Photoshop, Illustrator, and InDesign. Create stunning visuals for print and digital media.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    instructor: "Ms. Dilini Jayawardena",
    instructorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    schedule: "Monday - Thursday, 2:00 PM - 5:00 PM",
    requirements: ["Basic computer skills", "Creative mindset", "Age 16+"],
    certification: "Professional Certificate in Graphic Design",
    syllabus: [
      { title: "Design Fundamentals", topics: ["Color theory", "Typography", "Layout principles"] },
      { title: "Adobe Photoshop", topics: ["Photo editing", "Compositing", "Digital art"] },
      { title: "Adobe Illustrator", topics: ["Vector graphics", "Logo design", "Illustrations"] },
      { title: "Adobe InDesign", topics: ["Print layouts", "Brochures", "Magazine design"] }
    ]
  },
  {
    id: "5",
    title: "English Diploma",
    slug: "english-diploma",
    category: "Languages",
    duration: "6 Months",
    fees: "LKR 25,000",
    description: "Improve your English communication skills for professional and academic purposes. Focus on speaking, writing, reading, and listening skills.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    instructor: "Ms. Sarah Williams",
    instructorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    schedule: "Monday - Friday, 4:00 PM - 6:00 PM",
    requirements: ["Basic English knowledge", "Age 15+"],
    certification: "Diploma in English Language Proficiency",
    syllabus: [
      { title: "Grammar & Vocabulary", topics: ["Tenses", "Sentence structure", "Word building"] },
      { title: "Speaking Skills", topics: ["Pronunciation", "Conversations", "Presentations"] },
      { title: "Writing Skills", topics: ["Essay writing", "Business correspondence", "Creative writing"] },
      { title: "Exam Preparation", topics: ["IELTS preparation", "Interview skills", "Assessment"] }
    ]
  },
  {
    id: "6",
    title: "Web Development",
    slug: "web-development",
    category: "Information Technology",
    duration: "6 Months",
    fees: "LKR 50,000",
    description: "Learn to build modern websites and web applications using HTML, CSS, JavaScript, and popular frameworks like React.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    instructor: "Mr. Ashan De Silva",
    instructorImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
    schedule: "Monday - Friday, 10:00 AM - 1:00 PM",
    requirements: ["Basic computer skills", "Logical thinking", "Age 17+"],
    certification: "Professional Certificate in Web Development",
    syllabus: [
      { title: "HTML & CSS", topics: ["HTML5 semantics", "CSS3 styling", "Responsive design"] },
      { title: "JavaScript", topics: ["Core concepts", "DOM manipulation", "ES6+ features"] },
      { title: "React.js", topics: ["Components", "State management", "Hooks"] },
      { title: "Backend Basics", topics: ["Node.js", "APIs", "Database fundamentals"] }
    ]
  }
]

export const categories = ["All", "Information Technology", "Automotive", "Electrical", "Design", "Languages"]
