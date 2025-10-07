import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-6 py-20">
          <h1 className="text-4xl font-bold text-neutral-900">Terms of Service</h1>
          <p className="mt-4 text-sm text-neutral-600">Last updated: October 7, 2025</p>

          <div className="prose prose-neutral mt-8 max-w-none">
            <h2 className="text-2xl font-semibold text-neutral-900">Agreement to Terms</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              By accessing or using FluxPay's services, you agree to be bound by these Terms of Service and all
              applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from
              using our services.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Eligibility</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              To use FluxPay, you must be at least 18 years old and have the legal capacity to enter into binding
              contracts. You must provide accurate and complete information during registration and keep your account
              information up to date.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Account Security</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              You are responsible for maintaining the confidentiality of your account credentials and for all activities
              that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Service Description</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              FluxPay provides international money transfer services. We facilitate the transfer of funds from your
              account to designated recipients. Transfer times, fees, and exchange rates may vary based on the
              destination country, payment method, and other factors.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Fees and Charges</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              You agree to pay all applicable fees for our services as disclosed at the time of each transaction. Fees
              may include transfer fees, currency conversion fees, and third-party charges. All fees are non-refundable
              unless otherwise stated.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Prohibited Activities</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">You agree not to:</p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-neutral-700">
              <li>Use our services for any illegal or fraudulent purposes</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Provide false or misleading information</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use our services to transfer funds related to illegal activities</li>
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Limitation of Liability</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              FluxPay shall not be liable for any indirect, incidental, special, consequential, or punitive damages
              resulting from your use of our services. Our total liability shall not exceed the amount of fees paid by
              you in the 12 months preceding the claim.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Changes to Terms</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              We reserve the right to modify these Terms of Service at any time. We will notify you of any material
              changes by email or through our website. Your continued use of our services after such changes constitutes
              acceptance of the new terms.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-neutral-900">Contact Information</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              For questions about these Terms of Service, please contact us at:
            </p>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Email: legal@fluxpay.com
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
