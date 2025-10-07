"use client"

// components/SendMoney.tsx
import type React from "react"
import { useState } from "react"

type Step = 1 | 2 | 3 | 4
interface SendPayload {
  to: string
  amount: number
  currency: string
  destCurrency: string
  idempotencyKey: string
}

export const SendMoney: React.FC = () => {
  const [step, setStep] = useState<Step>(1)
  const [to, setTo] = useState("")
  const [amount, setAmount] = useState<number | "">("")
  const [currency, setCurrency] = useState("USD")
  const [destCurrency, setDestCurrency] = useState("EUR")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<any>(null)

  const validateStep1 = () => {
    if (!to || !amount || Number(amount) <= 0) {
      setError("Please provide a valid recipient and amount")
      return false
    }
    setError(null)
    return true
  }

  const mockFetchRate = async (from: string, to: string) => {
    // mock rate — in real app call /api/rates
    return 0.9317
  }

  const handleNext = async () => {
    if (step === 1) {
      if (!validateStep1()) return
      setStep(2)
      return
    }
    if (step === 2) {
      setStep(3)
      return
    }
    if (step === 3) {
      // confirm & send
      setLoading(true)
      try {
        const payload: SendPayload = {
          to,
          amount: Number(amount),
          currency,
          destCurrency,
          idempotencyKey: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        }
        // mock API call
        await new Promise((res) => setTimeout(res, 900))
        const tx = {
          transactionId: `tx_${Math.random().toString(36).slice(2, 9)}`,
          status: "processing",
          estimatedDelivery: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(),
        }
        setResult(tx)
        setStep(4)
      } catch (e: any) {
        setError(e.message || "Failed to send")
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="p-4 bg-white rounded-md shadow-sm max-w-md">
      <h3 className="font-semibold">Send Money</h3>
      {step === 1 && (
        <div className="mt-4 space-y-3">
          <label className="block text-sm">Recipient (email or phone)</label>
          <input value={to} onChange={(e) => setTo(e.target.value)} className="w-full p-2 border rounded" />
          <label className="block text-sm">Amount</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={amount as any}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="flex-1 p-2 border rounded"
            />
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="p-2 border rounded">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <div className="mt-3 flex justify-end">
            <button onClick={handleNext} className="px-4 py-2 bg-[var(--primary)] text-white rounded">
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-4 space-y-3">
          <div className="text-sm">Rate & fee preview</div>
          <RatePreview from={currency} to={destCurrency} amount={Number(amount)} />
          <div className="flex justify-between mt-3">
            <button onClick={() => setStep(1)} className="px-3 py-2 border rounded">
              Back
            </button>
            <button onClick={() => setStep(3)} className="px-3 py-2 bg-[var(--primary)] text-white rounded">
              Confirm details
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-4">
          <div className="text-sm">Enter 2FA code to confirm (mock)</div>
          <input className="w-full p-2 border rounded mt-2" placeholder="123456" />
          <div className="mt-3 flex justify-between">
            <button onClick={() => setStep(2)} className="px-3 py-2 border rounded">
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={loading}
              className="px-3 py-2 bg-[var(--primary)] text-white rounded"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      )}

      {step === 4 && result && (
        <div className="mt-4">
          <div className="text-sm text-green-700">Transaction created — ID: {result.transactionId}</div>
          <div className="text-sm mt-2">Status: {result.status}</div>
          <div className="text-sm mt-2">Estimated delivery: {new Date(result.estimatedDelivery).toLocaleString()}</div>
          <div className="mt-3">
            <button
              onClick={() => {
                setStep(1)
                setTo("")
                setAmount("")
                setResult(null)
              }}
              className="px-3 py-2 border rounded"
            >
              Send another
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const RatePreview: React.FC<{ from: string; to: string; amount: number }> = ({ from, to, amount }) => {
  const rate = 0.9317
  const fee = 7.0
  const delivered = Math.round((amount - fee) * rate * 100) / 100
  return (
    <div className="p-3 bg-neutral-50 rounded">
      <div className="text-sm">Rate: {rate}</div>
      <div className="text-sm">Fee: USD {fee.toFixed(2)}</div>
      <div className="text-sm font-medium mt-2">
        {to} {delivered}
      </div>
    </div>
  )
}
