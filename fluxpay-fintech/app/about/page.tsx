import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Globe, Users, Shield, TrendingUp, Award, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-neutral-200 bg-gradient-to-br from-primary/5 to-accent/5 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-5xl font-bold tracking-tight text-neutral-900 md:text-6xl">
                Making global money transfers simple and accessible
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-neutral-700">
                FluxPay was founded with a simple mission: to make international money transfers fast, affordable, and
                transparent for everyone, everywhere.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900">Our Mission</h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  We believe that sending money across borders should be as easy as sending a text message. Traditional
                  banks and money transfer services charge high fees and offer poor exchange rates, making it expensive
                  for people to support their families and businesses globally.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  FluxPay is changing that by leveraging modern technology to provide transparent pricing, real-time
                  exchange rates, and lightning-fast transfers at a fraction of the cost.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <Globe className="h-10 w-10 text-primary" />
                  <h3 className="mt-4 font-semibold text-neutral-900">Global Reach</h3>
                  <p className="mt-2 text-sm text-neutral-700">Send money to 180+ countries worldwide</p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <Users className="h-10 w-10 text-primary" />
                  <h3 className="mt-4 font-semibold text-neutral-900">5M+ Users</h3>
                  <p className="mt-2 text-sm text-neutral-700">Trusted by millions of customers globally</p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <Shield className="h-10 w-10 text-primary" />
                  <h3 className="mt-4 font-semibold text-neutral-900">Bank-Level Security</h3>
                  <p className="mt-2 text-sm text-neutral-700">Your money and data are always protected</p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-white p-6">
                  <TrendingUp className="h-10 w-10 text-primary" />
                  <h3 className="mt-4 font-semibold text-neutral-900">Best Rates</h3>
                  <p className="mt-2 text-sm text-neutral-700">Up to 8x cheaper than traditional banks</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="border-y border-neutral-200 bg-neutral-50 py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Our Values</h2>
              <p className="mt-4 text-lg text-neutral-700">These principles guide everything we do at FluxPay</p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-900">Transparency</h3>
                <p className="mt-2 text-neutral-700">
                  No hidden fees, no surprises. You always know exactly what you're paying and what your recipient will
                  receive.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-900">Excellence</h3>
                <p className="mt-2 text-neutral-700">
                  We're committed to providing the best possible service, with fast transfers and responsive customer
                  support.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-900">Customer First</h3>
                <p className="mt-2 text-neutral-700">
                  Your needs come first. We build our products and services around what matters most to you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-neutral-900">Ready to get started?</h2>
              <p className="mt-4 text-lg text-neutral-700">
                Join millions of people who trust FluxPay for their international money transfers
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 bg-primary px-8 text-white hover:bg-primary/90">
                  <Link href="/auth/sign-up">Create free account</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                  <Link href="/how-it-works">Learn how it works</Link>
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
