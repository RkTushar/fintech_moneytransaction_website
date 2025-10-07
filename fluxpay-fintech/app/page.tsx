import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Shield, Globe, TrendingUp, Code, Users, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <Badge className="mb-6 bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)]/20 border-[var(--primary)]/20">
                  Trusted by 50,000+ businesses worldwide
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
                  Move money. <span className="text-[var(--primary)]">Fast.</span>{" "}
                  <span className="text-[var(--accent)]">Secure.</span> Everywhere.
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 text-pretty">
                  International transfers, business payouts, and programmable payments — with transparent fees and
                  enterprise-grade security.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" asChild className="bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white">
                    <Link href="/auth/signup">
                      Get started <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/docs">Developer docs</Link>
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                    <span>Fast transfers</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                    <span>Transparent fees</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                    <span>Business payouts</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                    <span>Developer APIs</span>
                  </div>
                </div>
              </div>

              {/* Product Preview Card */}
              <div className="relative">
                <Card className="shadow-lg border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">Send Money</h3>
                      <Badge
                        variant="secondary"
                        className="bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/20"
                      >
                        Live preview
                      </Badge>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="block text-xs text-muted-foreground mb-1">You send</span>
                            <div className="text-2xl font-bold text-foreground">USD 1,200</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-muted-foreground mb-1">To</div>
                            <div className="font-medium text-foreground">anna@example.com</div>
                            <div className="text-xs text-muted-foreground mt-1">SEPA • Instant</div>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-muted-foreground">
                            <span>Exchange rate</span>
                            <span className="font-medium text-foreground">0.9317</span>
                          </div>
                          <div className="flex justify-between text-muted-foreground">
                            <span>Fee</span>
                            <span className="font-medium text-foreground">USD 7.00</span>
                          </div>
                          <div className="pt-2 border-t border-border flex justify-between">
                            <span className="font-medium text-foreground">Recipient receives</span>
                            <span className="font-bold text-[var(--accent)]">EUR 1,118.40</span>
                          </div>
                        </div>
                        <Button className="w-full mt-4 bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white">
                          Confirm transfer
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground text-center">
                        Estimated delivery: <span className="font-medium text-foreground">Within 2 hours</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
                Everything you need to move money globally
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Built for individuals and businesses who need fast, secure, and transparent international payments.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-[var(--primary)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Send money in minutes, not days. Most transfers complete within 2 hours with real-time tracking.
                  </p>
                  <Link
                    href="/features"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-[var(--accent)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Bank-Level Security</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Enterprise-grade encryption, 2FA, and compliance with global financial regulations (KYC/AML).
                  </p>
                  <Link
                    href="/features"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--success)]/10 flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6 text-[var(--success)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Global Coverage</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Send to 180+ countries with support for 50+ currencies and local payment methods.
                  </p>
                  <Link
                    href="/features"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>

              {/* Feature 4 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--warning)]/10 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-[var(--warning)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Transparent Pricing</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    No hidden fees. See the exact exchange rate and fees before you send, every time.
                  </p>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>

              {/* Feature 5 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                    <Code className="h-6 w-6 text-[var(--primary)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Developer APIs</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Build custom payment flows with our REST APIs, webhooks, and comprehensive documentation.
                  </p>
                  <Link
                    href="/docs"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>

              {/* Feature 6 */}
              <Card className="border-border/50 hover:border-[var(--primary)]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-[var(--accent)]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Business Payouts</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Pay contractors, suppliers, and employees globally with CSV bulk uploads and automated workflows.
                  </p>
                  <Link
                    href="/business"
                    className="inline-flex items-center text-sm font-medium text-[var(--primary)] mt-4 hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-28 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Ready to move money globally?</h2>
            <p className="text-lg text-white/90 mb-8 text-pretty">
              Join thousands of businesses and individuals who trust FluxPay for their international payments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="bg-white text-[var(--primary)] hover:bg-white/90"
              >
                <Link href="/auth/signup">
                  Get started for free <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="/support">Talk to sales</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
