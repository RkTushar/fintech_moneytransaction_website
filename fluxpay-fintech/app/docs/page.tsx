import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Book, Webhook, Key, Zap, Shield, ExternalLink } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Book className="h-4 w-4" />
            Developer Documentation
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Build with <span className="text-primary">FluxPay API</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Everything you need to integrate global payments into your application. Simple, powerful, and
            developer-friendly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Get API keys</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#quickstart">Quick start guide</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-4 border-b">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "Quick Start", href: "#quickstart" },
              { icon: Code, title: "API Reference", href: "#api-reference" },
              { icon: Webhook, title: "Webhooks", href: "#webhooks" },
              { icon: Key, title: "Authentication", href: "#authentication" },
            ].map((link) => (
              <Link key={link.title} href={link.href}>
                <Card className="hover:border-primary transition-colors cursor-pointer h-full">
                  <CardHeader>
                    <link.icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">{link.title}</CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section id="quickstart" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Quick Start</h2>
          <p className="text-xl text-muted-foreground mb-12">Get up and running with FluxPay in minutes</p>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>1. Get your API keys</CardTitle>
                <CardDescription>Sign up and retrieve your API keys from the dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg">
                  <code className="text-sm">
                    Test Key: sk_test_4eC39HqLyjWDarjtT1zdp7dc
                    <br />
                    Live Key: sk_live_xxxxxxxxxxxxxxxxxxxx
                  </code>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Install the SDK</CardTitle>
                <CardDescription>Choose your preferred language</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-neutral-900 text-white p-4 rounded-lg">
                    <div className="text-xs text-gray-400 mb-2">Node.js</div>
                    <code className="text-sm">npm install @fluxpay/node</code>
                  </div>
                  <div className="bg-neutral-900 text-white p-4 rounded-lg">
                    <div className="text-xs text-gray-400 mb-2">Python</div>
                    <code className="text-sm">pip install fluxpay</code>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Make your first API call</CardTitle>
                <CardDescription>Send a test payment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-neutral-900 text-white p-6 rounded-lg overflow-x-auto">
                  <pre className="text-sm">
                    <code>{`const FluxPay = require('@fluxpay/node');
const fluxpay = new FluxPay('sk_test_...');

// Create a payment
const payment = await fluxpay.payments.create({
  amount: 1000,
  currency: 'USD',
  recipient: 'user@example.com',
  description: 'Test payment'
});

console.log(payment);
// {
//   id: 'pay_1234567890',
//   status: 'processing',
//   amount: 1000,
//   currency: 'USD',
//   created: 1704067200
// }`}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* API Reference */}
      <section id="api-reference" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">API Reference</h2>
          <p className="text-xl text-muted-foreground mb-12">Complete reference for all FluxPay API endpoints</p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Payments",
                description: "Create, retrieve, and manage payments",
                endpoints: ["POST /api/payments", "GET /api/payments/:id", "GET /api/payments"],
              },
              {
                title: "Recipients",
                description: "Manage payment recipients",
                endpoints: ["POST /api/recipients", "GET /api/recipients/:id", "DELETE /api/recipients/:id"],
              },
              {
                title: "Transactions",
                description: "View transaction history and details",
                endpoints: ["GET /api/transactions", "GET /api/transactions/:id"],
              },
              {
                title: "Exchange Rates",
                description: "Get real-time exchange rates",
                endpoints: ["GET /api/exchange-rate", "GET /api/exchange-rate/history"],
              },
            ].map((section) => (
              <Card key={section.title}>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.endpoints.map((endpoint) => (
                      <li key={endpoint} className="font-mono text-sm bg-muted px-3 py-2 rounded">
                        {endpoint}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Example: Create a Payment</CardTitle>
              <CardDescription>POST /api/transactions/send</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Request</h4>
                <div className="bg-neutral-900 text-white p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">
                    <code>{`curl -X POST https://api.fluxpay.com/api/transactions/send \\
  -H "Authorization: Bearer sk_test_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "fromUserId": "user_123",
    "to": "anna@example.com",
    "amount": 1200,
    "currency": "USD",
    "destinationCurrency": "EUR",
    "idempotencyKey": "uuid-v4"
  }'`}</code>
                  </pre>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Response (202 Accepted)</h4>
                <div className="bg-neutral-900 text-white p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">
                    <code>{`{
  "transactionId": "tx_789",
  "status": "processing",
  "estimatedDelivery": "2025-10-08T12:00:00Z"
}`}</code>
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Webhooks */}
      <section id="webhooks" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Webhooks</h2>
          <p className="text-xl text-muted-foreground mb-12">Receive real-time notifications about payment events</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Available Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {[
                      "payment.created",
                      "payment.processing",
                      "payment.completed",
                      "payment.failed",
                      "recipient.created",
                      "transaction.updated",
                    ].map((event) => (
                      <li key={event} className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent" />
                        <code className="text-sm">{event}</code>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Webhook Payload Example</CardTitle>
                <CardDescription>transaction.updated event</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-neutral-900 text-white p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">
                    <code>{`{
  "event": "transaction.updated",
  "transactionId": "tx_789",
  "status": "completed",
  "deliveredAmount": 1118.40,
  "fee": 7.00,
  "timestamp": "2025-10-08T12:00:00Z"
}`}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Webhook Security</CardTitle>
              <CardDescription>Verify webhook signatures to ensure authenticity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-neutral-900 text-white p-4 rounded-lg overflow-x-auto">
                <pre className="text-sm">
                  <code>{`const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Authentication */}
      <section id="authentication" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Authentication</h2>
          <p className="text-xl text-muted-foreground mb-12">Secure your API requests with API keys</p>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Key Authentication</CardTitle>
                <CardDescription>Include your API key in the Authorization header</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-neutral-900 text-white p-4 rounded-lg">
                  <code className="text-sm">Authorization: Bearer sk_test_4eC39HqLyjWDarjtT1zdp7dc</code>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Test vs Live Keys</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-5 w-5 text-accent" />
                      <span className="font-semibold">Test Keys (sk_test_...)</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Use test keys in development. No real money is moved, and you can simulate various scenarios.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Live Keys (sk_live_...)</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Use live keys in production. Real payments are processed and fees apply.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Official SDKs</h2>
          <p className="text-xl text-muted-foreground mb-12 text-center">
            Use our official libraries to integrate FluxPay in your favorite language
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Node.js", package: "@fluxpay/node", install: "npm install @fluxpay/node" },
              { name: "Python", package: "fluxpay", install: "pip install fluxpay" },
              { name: "Ruby", package: "fluxpay", install: "gem install fluxpay" },
              { name: "PHP", package: "fluxpay/fluxpay-php", install: "composer require fluxpay/fluxpay-php" },
            ].map((sdk) => (
              <Card key={sdk.name}>
                <CardHeader>
                  <CardTitle>{sdk.name}</CardTitle>
                  <CardDescription className="font-mono text-xs">{sdk.package}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-3 rounded text-xs font-mono mb-4">{sdk.install}</div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <Link href="#">
                      View docs <ExternalLink className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to start building?</h2>
          <p className="text-xl mb-8 opacity-90">Get your API keys and start integrating FluxPay today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/sign-up">Get API keys</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/business">View business solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
