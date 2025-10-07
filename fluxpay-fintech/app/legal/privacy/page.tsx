import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-6 py-20">
          <h1 className="text-4xl font-bold text-neutral-900">Privacy Policy</h1>
          <p className="mt-4 text-sm text-neutral-600">Last updated: October 7, 2025</p>

          <div className="prose prose-neutral mt-8 max-w-none">
            <h2 className="text-2xl font-semibold text-neutral-900">Introduction</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              FluxPay ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how
              we collect, use, disclose, and safeguard your information when you use our money transfer services.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Information We Collect</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-neutral-700">
              <li>Personal identification information (name, email address, phone number, date of birth)</li>
              <li>Financial information (bank account details, payment card information)</li>
              <li>Identity verification documents (passport, driver's license, national ID)</li>
              <li>Transaction information (transfer amounts, recipients, payment methods)</li>
              <li>Device and usage information (IP address, browser type, operating system)</li>
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">How We Use Your Information</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">We use the information we collect to:</p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-neutral-700">
              <li>Process your money transfers and provide our services</li>
              <li>Verify your identity and comply with KYC/AML regulations</li>
              <li>Prevent fraud and enhance security</li>
              <li>Communicate with you about your account and transactions</li>
              <li>Improve our services and develop new features</li>
              <li>Comply with legal obligations and regulatory requirements</li>
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Data Security</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              We implement industry-standard security measures to protect your information, including 256-bit
              encryption, secure data storage, regular security audits, and access controls. However, no method of
              transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Data Retention</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              We retain your personal information for as long as necessary to provide our services and comply with legal
              obligations. Identity verification documents are stored securely for 5 years or as required by law.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Your Rights</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Depending on your location, you may have the right to access, correct, delete, or export your personal
              information. You may also have the right to object to or restrict certain processing activities. To
              exercise these rights, please contact us at privacy@fluxpay.com.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Contact Us</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Email: privacy@fluxpay.com
              <br />
              Address: 123 Financial Street, San Francisco, CA 94105
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
