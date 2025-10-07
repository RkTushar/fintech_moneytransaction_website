export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--primary)] rounded-md" aria-hidden />
          <span className="font-semibold text-lg">FluxPay</span>
        </div>
        <nav className="flex gap-6 items-center">
          <a href="/features">Features</a>
          <a href="/pricing">Pricing</a>
          <a href="/docs">Docs</a>
          <a className="btn btn-primary" href="/auth/signup">
            Get started
          </a>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-20 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">Move money. Fast. Secure. Everywhere.</h1>
          <p className="mt-6 text-lg text-neutral-700">
            International transfers, business payouts, and programmable payments — with transparent fees and
            enterprise-grade security.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="/auth/signup" className="px-5 py-3 rounded-md bg-[var(--primary)] text-white">
              Get started
            </a>
            <a href="/docs" className="px-5 py-3 rounded-md border">
              Developer docs
            </a>
          </div>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-neutral-600">
            <li>✅ Fast transfers — minutes to a few business hours</li>
            <li>✅ Transparent fees — know before you send</li>
            <li>✅ Business payouts & CSV mass-pay</li>
            <li>✅ Developer-friendly APIs & webhooks</li>
          </ul>
        </div>

        <div>
          {/* Placeholder for product mockup */}
          <div className="w-full rounded-xl border p-6 shadow-sm">
            <h3 className="font-semibold">Send Money — live preview</h3>
            <div className="mt-4">
              <div className="p-4 bg-neutral-50 rounded-md">
                <div className="flex justify-between">
                  <div>
                    <span className="block text-xs text-neutral-500">You send</span>
                    <div className="text-xl font-semibold">USD 1,200</div>
                    <div className="text-sm text-neutral-500 mt-1">
                      Recipient receives: EUR 1,118 • Fee: USD 7 • Rate: 0.9317
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-neutral-500">To</div>
                    <div className="font-medium">anna@example.com</div>
                    <div className="text-sm text-neutral-500 mt-1">SEPA • Instant</div>
                  </div>
                </div>
                <div className="mt-4">
                  <button className="px-4 py-2 rounded-md bg-[var(--accent)] text-white">Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center text-sm text-neutral-600">
          <div>© {new Date().getFullYear()} FluxPay — Move money. Fast. Secure. Everywhere.</div>
          <div className="flex gap-4">
            <a href="/legal/privacy-policy">Privacy</a>
            <a href="/legal/terms">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
