import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { UserPlus, CreditCard, Send, CheckCircle } from "lucide-react"

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-5xl font-bold tracking-tight text-neutral-900 md:text-6xl">
                How FluxPay works
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-neutral-700">
                Send money internationally in four simple steps. Fast, secure, and transparent.
              </p>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-4xl space-y-16">
              {/* Step 1 */}
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                    1
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">Create your account</h2>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                    Sign up in minutes with just your email. No lengthy forms or complicated verification processes to
                    get started.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Free to create an account</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">No monthly fees or minimums</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Secure email verification</span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex h-64 w-full items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5">
                    <UserPlus className="h-24 w-24 text-primary" />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="flex items-center justify-center lg:order-1">
                  <div className="flex h-64 w-full items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-br from-accent/5 to-primary/5">
                    <CreditCard className="h-24 w-24 text-accent" />
                  </div>
                </div>
                <div className="flex flex-col justify-center lg:order-0">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-bold text-white">
                    2
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">Enter transfer details</h2>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                    Tell us how much you want to send, who you're sending to, and how you want to pay. We'll show you
                    the exact exchange rate and fees upfront.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Real-time exchange rates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Transparent fee breakdown</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Save recipients for next time</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Step 3 */}
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                    3
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">Verify and send</h2>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                    Review your transfer details and confirm with two-factor authentication for added security. Your
                    money is protected every step of the way.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Two-factor authentication</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Bank-level encryption</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Instant confirmation</span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex h-64 w-full items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5">
                    <Send className="h-24 w-24 text-primary" />
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="flex items-center justify-center lg:order-1">
                  <div className="flex h-64 w-full items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-br from-accent/5 to-primary/5">
                    <CheckCircle className="h-24 w-24 text-accent" />
                  </div>
                </div>
                <div className="flex flex-col justify-center lg:order-0">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-bold text-white">
                    4
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">Track your transfer</h2>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                    Monitor your transfer in real-time from your dashboard. Get notified when your money arrives, and
                    access receipts anytime.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Real-time status updates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Email and SMS notifications</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                      <span className="text-neutral-700">Digital receipts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-neutral-200 bg-neutral-50 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Ready to send money?</h2>
              <p className="mt-4 text-lg text-neutral-700">
                Join millions of people who trust FluxPay for fast, affordable international transfers
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 bg-primary px-8 text-white hover:bg-primary/90">
                  <Link href="/auth/sign-up">Get started free</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                  <Link href="/pricing">View pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
