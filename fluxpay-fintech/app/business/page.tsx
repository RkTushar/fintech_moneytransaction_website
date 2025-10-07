import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, Zap, Shield, Globe, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react"

export default function BusinessPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Building2 className="h-4 w-4" />
            FluxPay for Business
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Scale your business with <span className="text-primary">global payments</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Send mass payouts, manage international transfers, and streamline your business payments with
            enterprise-grade security and compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Start free trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">View pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 border-b">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10K+", label: "Businesses" },
              { value: "$2B+", label: "Processed" },
              { value: "150+", label: "Countries" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built for modern businesses</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage global payments at scale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Mass Payouts",
                description:
                  "Send payments to thousands of recipients with a single CSV upload. Automated validation and processing.",
              },
              {
                icon: Zap,
                title: "Instant Transfers",
                description: "Real-time payments to 150+ countries. Most transfers complete in minutes, not days.",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-level encryption, 2FA, role-based access control, and SOC 2 Type II compliance.",
              },
              {
                icon: Globe,
                title: "Multi-Currency",
                description: "Support for 50+ currencies with competitive exchange rates and transparent fees.",
              },
              {
                icon: TrendingUp,
                title: "Analytics & Reporting",
                description: "Real-time dashboards, custom reports, and automated reconciliation for accounting.",
              },
              {
                icon: Building2,
                title: "API Integration",
                description: "RESTful API with webhooks, SDKs for popular languages, and comprehensive documentation.",
              },
            ].map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by businesses worldwide</h2>
            <p className="text-xl text-muted-foreground">
              From startups to enterprises, FluxPay powers global payments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "E-commerce",
                description:
                  "Pay international suppliers, manage marketplace payouts, and handle customer refunds seamlessly.",
                benefits: ["Automated vendor payments", "Multi-currency checkout", "Instant refunds"],
              },
              {
                title: "Freelance Platforms",
                description: "Pay contractors globally with flexible payout schedules and multiple payment methods.",
                benefits: ["Bulk contractor payments", "Flexible schedules", "Tax compliance"],
              },
              {
                title: "SaaS Companies",
                description: "Manage subscription billing, affiliate payouts, and international team salaries.",
                benefits: ["Recurring payments", "Affiliate management", "Global payroll"],
              },
            ].map((useCase) => (
              <Card key={useCase.title}>
                <CardHeader>
                  <CardTitle className="text-2xl">{useCase.title}</CardTitle>
                  <CardDescription className="text-base">{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {useCase.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Integrate in minutes, not months</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our developer-friendly API and comprehensive SDKs make integration simple. Get started with just a few
                lines of code.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "RESTful API with clear documentation",
                  "Webhooks for real-time updates",
                  "SDKs for Node.js, Python, Ruby, PHP",
                  "Sandbox environment for testing",
                  "Dedicated developer support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link href="/docs">
                  View API documentation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <Card className="p-6 bg-neutral-900 text-white">
              <pre className="text-sm overflow-x-auto">
                <code>{`// Send a payment
const payment = await fluxpay.payments.create({
  amount: 1000,
  currency: 'USD',
  recipient: 'user@example.com',
  description: 'Invoice #1234'
});

console.log(payment.status);
// => 'processing'`}</code>
              </pre>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to scale your business payments?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of businesses using FluxPay to send payments globally
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/sign-up">Start free trial</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/pricing">Contact sales</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
