import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-5xl font-bold tracking-tight text-neutral-900 md:text-6xl">
                Simple, transparent pricing
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-neutral-700">
                No hidden fees. No surprises. Just fast, affordable international transfers.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Comparison */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-4xl">
              <div className="rounded-lg border border-neutral-200 bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-neutral-900">How much does it cost?</h2>
                <p className="mt-2 text-neutral-700">
                  Our fees vary by corridor and payment method, but we're always transparent about costs.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                    <div>
                      <p className="font-semibold text-neutral-900">Transfer fee</p>
                      <p className="text-sm text-neutral-600">Flat fee per transaction</p>
                    </div>
                    <p className="text-2xl font-bold text-primary">$3.99</p>
                  </div>

                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                    <div>
                      <p className="font-semibold text-neutral-900">Exchange rate markup</p>
                      <p className="text-sm text-neutral-600">Added to the mid-market rate</p>
                    </div>
                    <p className="text-2xl font-bold text-primary">0.5%</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-neutral-900">Total cost example</p>
                      <p className="text-sm text-neutral-600">Sending $1,000 USD to EUR</p>
                    </div>
                    <p className="text-2xl font-bold text-primary">$8.99</p>
                  </div>
                </div>

                <div className="mt-8 rounded-lg bg-accent/10 p-4">
                  <p className="text-sm font-medium text-neutral-900">Compare to traditional banks:</p>
                  <p className="mt-1 text-sm text-neutral-700">
                    Banks typically charge $25-45 in fees plus 3-5% exchange rate markup. That's $55-95 for the same
                    $1,000 transfer!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Included */}
        <section className="border-y border-neutral-200 bg-neutral-50 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Everything included</h2>
              <p className="mt-4 text-lg text-neutral-700">All features available to every FluxPay user</p>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
              {[
                "Real-time exchange rates",
                "Bank-level security",
                "24/7 customer support",
                "Mobile app access",
                "Save recipients for faster transfers",
                "Transaction history & receipts",
                "Multi-currency support",
                "Email & SMS notifications",
                "No monthly fees",
                "No minimum transfer amount",
                "Fast delivery (minutes to hours)",
                "Transparent fee breakdown",
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-neutral-900">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Start saving on your transfers today</h2>
              <p className="mt-4 text-lg text-neutral-700">
                Create your free account in minutes and send your first transfer
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="h-12 bg-primary px-8 text-white hover:bg-primary/90">
                  <Link href="/auth/sign-up">Get started free</Link>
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
