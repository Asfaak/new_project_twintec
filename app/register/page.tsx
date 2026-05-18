import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { RegisterForm } from "@/components/register/register-form"

export const metadata: Metadata = {
  title: "Register | TWINTEC Vocational Training Institute",
  description: "Register for our vocational training courses. Start your journey to a successful career today."
}

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <RegisterForm />
      </main>
      <Footer />
    </>
  )
}
