import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail, CheckCircle2 } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-primary">FluxPay</h1>
          </Link>
        </div>

        <Card className="border-neutral-200 shadow-lg">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Check your email</CardTitle>
            <CardDescription className="text-base">
              We've sent you a confirmation link to verify your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-neutral-50 p-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary" />
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-neutral-900">What's next?</p>
                  <ol className="list-inside list-decimal space-y-1 text-neutral-700">
                    <li>Check your inbox for a confirmation email</li>
                    <li>Click the verification link in the email</li>
                    <li>Log in to your FluxPay account</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button asChild className="h-11 w-full bg-primary text-white hover:bg-primary/90">
                <Link href="/auth/login">Go to login</Link>
              </Button>

              <p className="text-center text-xs text-neutral-600">
                Didn't receive the email? Check your spam folder or{" "}
                <Link href="/auth/sign-up" className="text-primary hover:underline">
                  try signing up again
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
