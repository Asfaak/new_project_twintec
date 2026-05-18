import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { email, password, firstName, lastName, phone, courseEnrolled } =
    await req.json()

  const supabase = await createClient()

  // Sign up with Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo:
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
        `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/auth/callback`,
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  })

  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 400 })
  }

  // Insert student profile into public.students table
  if (authData.user) {
    const { error: profileError } = await supabase.from('students').insert({
      id: authData.user.id,
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      course_enrolled: courseEnrolled,
    })

    if (profileError) {
      console.error('Profile creation error:', profileError)
      return NextResponse.json(
        { error: 'Failed to create student profile' },
        { status: 400 }
      )
    }
  }

  return NextResponse.json(
    { message: 'Sign up successful. Please check your email to confirm.' },
    { status: 200 }
  )
}
