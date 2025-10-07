import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, Lock, Eye, FileCheck, Bell, Users } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h1 className="text-balance text-5xl font-bold tracking-tight text-neutral-900 md:text-6xl">
                Your security is our priority
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-neutral-700">
                We use bank-level security measures to protect your money and personal information at every step.
              </p>
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-5xl">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">256-bit Encryption</h3>
                  <p className="mt-2 text-neutral-700">
                    All data is encrypted in transit and at rest using industry-standard AES-256 encryption, the same
                    level used by banks.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">Two-Factor Authentication</h3>
                  <p className="mt-2 text-neutral-700">
                    Add an extra layer of security to your account with 2FA. Verify transactions with a code sent to
                    your phone.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">24/7 Monitoring</h3>
                  <p className="mt-2 text-neutral-700">
                    Our security team monitors transactions around the clock to detect and prevent fraudulent activity.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <FileCheck className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">Regulatory Compliance</h3>
                  <p className="mt-2 text-neutral-700">
                    We're fully licensed and regulated, complying with KYC/AML requirements to keep the financial system
                    safe.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Bell className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">Instant Alerts</h3>
                  <p className="mt-2 text-neutral-700">
                    Get notified immediately of any account activity via email and SMS, so you're always in control.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-neutral-900">Dedicated Support</h3>
                  <p className="mt-2 text-neutral-700">
                    Our security team is available 24/7 to help with any concerns or suspicious activity on your
                    account.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="border-y border-neutral-200 bg-neutral-50 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-center text-3xl font-bold text-neutral-900">Regulatory Compliance</h2>
              <p className="mt-4 text-center text-lg text-neutral-700">
                FluxPay is fully licensed and regulated in all jurisdictions where we operate
              </p>

              <div className="mt-12 space-y-6">
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <h3 className="font-semibold text-neutral-900">Know Your Customer (KYC)</h3>
                  <p className="mt-2 text-neutral-700">
                    We verify the identity of all users to prevent fraud and comply with international regulations. Your
                    documents are encrypted and stored securely.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <h3 className="font-semibold text-neutral-900">Anti-Money Laundering (AML)</h3>
                  <p className="mt-2 text-neutral-700">
                    We monitor all transactions for suspicious activity and report to relevant authorities as required
                    by law to prevent money laundering.
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <h3 className="font-semibold text-neutral-900">Data Protection</h3>
                  <p className="mt-2 text-neutral-700">
                    We comply with GDPR, CCPA, and other data protection regulations. Your personal information is never
                    sold or shared without your consent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Your money is safe with FluxPay</h2>
              <p className="mt-4 text-lg text-neutral-700">
                Join millions of users who trust us with their international transfers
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
