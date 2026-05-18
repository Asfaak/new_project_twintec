import type { Metadata } from "next"
import { LoginForm } from "@/components/login/login-form"

export const metadata: Metadata = {
  title: "Login | TWINTEC Vocational Training Institute",
  description: "Login to your TWINTEC student portal to access courses, grades, and resources."
}

export default function LoginPage() {
  return <LoginForm />
}
