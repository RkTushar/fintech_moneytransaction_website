"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"

type Step = 1 | 2 | 3 | 4

interface SendPayload {
  to: string
  amount: number
  currency: string
  destCurrency: string
  idempotencyKey: string
}

export function SendMoney() {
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
    // Mock rate — in real app call /api/rates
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
      // Confirm & send
      setLoading(true)
      try {
        const payload: SendPayload = {
          to,
          amount: Number(amount),
          currency,
          destCurrency,
          idempotencyKey: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        }
        // Mock API call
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

  const handleReset = () => {
    setStep(1)
    setTo("")
    setAmount("")
    setResult(null)
    setError(null)
  }

  return (
    <Card className="w-full max-w-lg mx-auto shadow-lg">
      <CardHeader>
        <CardTitle>Send Money</CardTitle>
        <CardDescription>
          {step === 1 && "Enter recipient and amount"}
          {step === 2 && "Review exchange rate and fees"}
          {step === 3 && "Confirm your transfer"}
          {step === 4 && "Transfer initiated"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Step 1: Enter Details */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient (email or phone)</Label>
              <Input
                id="recipient"
                type="text"
                placeholder="anna@example.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <div className="flex gap-2">
                <Input
                  id="amount"
                  type="number"
                  placeholder="1200"
                  value={amount as any}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="flex-1"
                />
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="destCurrency">Recipient currency</Label>
              <Select value={destCurrency} onValueChange={setDestCurrency}>
                <SelectTrigger id="destCurrency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

            <Button onClick={handleNext} className="w-full bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white">
              Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Step 2: Rate Preview */}
        {step === 2 && (
          <div className="space-y-4">
            <RatePreview from={currency} to={destCurrency} amount={Number(amount)} />
            <div className="flex gap-3">
              <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white"
              >
                Confirm details
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: 2FA Confirmation */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">You send</span>
                <span className="font-medium">
                  {currency} {amount}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Recipient gets</span>
                <span className="font-medium text-[var(--accent)]">
                  {destCurrency} {((Number(amount) - 7) * 0.9317).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">To</span>
                <span className="font-medium">{to}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="twofa">Enter 2FA code (mock)</Label>
              <Input id="twofa" type="text" placeholder="123456" />
              <p className="text-xs text-muted-foreground">
                In production, this would verify your identity via SMS or authenticator app.
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={loading}
                className="flex-1 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send money"
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && result && (
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[var(--success)]/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8 text-[var(--success)]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Transfer initiated!</h3>
              <p className="text-sm text-muted-foreground">
                Your money is on its way. We'll notify you when it arrives.
              </p>
            </div>

            <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">{result.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge
                  variant="secondary"
                  className="bg-[var(--warning)]/10 text-[var(--warning)] border-[var(--warning)]/20"
                >
                  {result.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated delivery</span>
                <span className="font-medium">{new Date(result.estimatedDelivery).toLocaleString()}</span>
              </div>
            </div>

            <Button onClick={handleReset} variant="outline" className="w-full bg-transparent">
              Send another transfer
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

const RatePreview: React.FC<{ from: string; to: string; amount: number }> = ({ from, to, amount }) => {
  const rate = 0.9317
  const fee = 7.0
  const delivered = Math.round((amount - fee) * rate * 100) / 100

  return (
    <div className="p-4 bg-muted rounded-lg space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Exchange rate</span>
        <span className="font-medium">{rate}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Transfer fee</span>
        <span className="font-medium">
          {from} {fee.toFixed(2)}
        </span>
      </div>
      <div className="pt-3 border-t border-border flex justify-between items-center">
        <span className="font-medium">Recipient receives</span>
        <span className="text-lg font-bold text-[var(--accent)]">
          {to} {delivered}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">Estimated delivery: Within 2 hours</p>
    </div>
  )
}
