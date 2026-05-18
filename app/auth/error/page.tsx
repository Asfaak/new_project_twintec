'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function AuthErrorPage() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message') || 'An authentication error occurred'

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
              {/* Error Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex justify-center mb-6"
              >
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-destructive" />
                </div>
              </motion.div>

              <h1 className="text-2xl font-bold text-foreground mb-2">
                Authentication Error
              </h1>

              <p className="text-muted-foreground mb-6">
                {message}
              </p>

              {/* Troubleshooting */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                <p className="font-medium text-blue-900 text-sm mb-3">
                  Try these steps:
                </p>
                <ul className="text-xs text-blue-700 space-y-2">
                  <li>• Check that the confirmation link is correct</li>
                  <li>• The link may have expired - request a new one</li>
                  <li>• Clear your browser cache and try again</li>
                  <li>• Use the same browser you registered with</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link href="/register" className="block">
                  <Button className="w-full">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Registration
                  </Button>
                </Link>

                <Link href="/contact" className="block">
                  <Button variant="outline" className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                </Link>
              </div>

              {/* Help Text */}
              <p className="text-xs text-muted-foreground mt-6">
                Need help?{' '}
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
