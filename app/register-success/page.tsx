'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Mail, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function RegisterSuccessPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-border/50 shadow-lg">
            <CardContent className="p-8 text-center">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex justify-center mb-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </motion.div>

              <h1 className="text-2xl font-bold text-foreground mb-2">
                Registration Successful!
              </h1>

              <p className="text-muted-foreground mb-6">
                Welcome to TWINTEC Vocational Training Institute
              </p>

              {/* Email Verification Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="font-medium text-blue-900 text-sm">
                      Check Your Email
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      We&apos;ve sent a confirmation link to your email address. Please click
                      it to verify your account before logging in.
                    </p>
                  </div>
                </div>
              </div>

              {/* What's Next */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-left">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Verify Your Email
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Click the link in the confirmation email
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-left">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Return & Login
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Use your email and password to access your account
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-left">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Start Learning
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Access your course materials and begin your training
                    </p>
                  </div>
                </div>
              </div>

              {/* Didn't receive email */}
              <p className="text-xs text-muted-foreground mb-6">
                Didn&apos;t receive the email? Check your spam folder or{' '}
                <Link href="/contact" className="text-primary hover:underline">
                  contact support
                </Link>
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link href="/login" className="block">
                  <Button className="w-full">
                    Go to Login
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>

                <Link href="/" className="block">
                  <Button variant="outline" className="w-full">
                    Back to Home
                  </Button>
                </Link>
              </div>

              {/* Help Text */}
              <p className="text-xs text-muted-foreground mt-6">
                Having trouble?{' '}
                <Link href="/contact" className="text-primary hover:underline">
                  Get in touch with us
                </Link>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
