"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type Step = "details" | "review" | "verify" | "success"

interface TransferData {
  recipientEmail: string
  recipientName: string
  amount: string
  currency: string
  destinationCurrency: string
  country: string
}

export default function SendMoneyPage() {
  const [step, setStep] = useState<Step>("details")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [transactionId, setTransactionId] = useState<string | null>(null)
  const router = useRouter()

  const [transferData, setTransferData] = useState<TransferData>({
    recipientEmail: "",
    recipientName: "",
    amount: "",
    currency: "USD",
    destinationCurrency: "EUR",
    country: "Germany",
  })

  const [verificationCode, setVerificationCode] = useState("")
  const [exchangeRate, setExchangeRate] = useState(0.92)
  const [fee, setFee] = useState(3.99)

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!transferData.amount || Number.parseFloat(transferData.amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    // Simulate exchange rate fetch
    setExchangeRate(0.92)
    setFee(3.99)
    setStep("review")
  }

  const handleReviewConfirm = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate sending 2FA code
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setStep("verify")
    } catch (err) {
      setError("Failed to send verification code")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error("Not authenticated")

      // Create transaction
      const { data: transaction, error: txError } = await supabase
        .from("transactions")
        .insert({
          user_id: user.id,
          recipient_email: transferData.recipientEmail,
          recipient_name: transferData.recipientName,
          amount: Number.parseFloat(transferData.amount),
          currency: transferData.currency,
          destination_currency: transferData.destinationCurrency,
          exchange_rate: exchangeRate,
          delivered_amount: Number.parseFloat(transferData.amount) * exchangeRate,
          fee: fee,
          status: "processing",
          idempotency_key: crypto.randomUUID(),
          estimated_delivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        })
        .select()
        .single()

      if (txError) throw txError

      setTransactionId(transaction.id)
      setStep("success")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process transaction")
    } finally {
      setIsLoading(false)
    }
  }

  const deliveredAmount = Number.parseFloat(transferData.amount || "0") * exchangeRate
  const totalCost = Number.parseFloat(transferData.amount || "0") + fee

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Steps */}
      <div className="mb-8 flex items-center justify-between">
        {[
          { key: "details", label: "Details" },
          { key: "review", label: "Review" },
          { key: "verify", label: "Verify" },
          { key: "success", label: "Complete" },
        ].map((s, index) => (
          <div key={s.key} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold",
                  step === s.key
                    ? "bg-primary text-white"
                    : ["details", "review", "verify", "success"].indexOf(step) >
                        ["details", "review", "verify", "success"].indexOf(s.key)
                      ? "bg-green-500 text-white"
                      : "bg-neutral-200 text-neutral-600",
                )}
              >
                {["details", "review", "verify", "success"].indexOf(step) >
                ["details", "review", "verify", "success"].indexOf(s.key) ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  index + 1
                )}
              </div>
              <span className="hidden text-sm font-medium text-neutral-700 sm:block">{s.label}</span>
            </div>
            {index < 3 && <div className="mx-2 h-0.5 flex-1 bg-neutral-200" />}
          </div>
        ))}
      </div>

      {/* Step 1: Enter Details */}
      {step === "details" && (
        <Card>
          <CardHeader>
            <CardTitle>Send Money</CardTitle>
            <CardDescription>Enter the transfer details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount to send</Label>
                <div className="flex gap-2">
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="1000.00"
                    value={transferData.amount}
                    onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                    className="flex-1"
                    required
                  />
                  <Select
                    value={transferData.currency}
                    onValueChange={(v) => setTransferData({ ...transferData, currency: v })}
                  >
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
                <Label htmlFor="destinationCurrency">Recipient receives</Label>
                <Select
                  value={transferData.destinationCurrency}
                  onValueChange={(v) => setTransferData({ ...transferData, destinationCurrency: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                    <SelectItem value="MXN">MXN - Mexican Peso</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select
                  value={transferData.country}
                  onValueChange={(v) => setTransferData({ ...transferData, country: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Germany">Germany</SelectItem>
                    <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="Mexico">Mexico</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient name</Label>
                <Input
                  id="recipientName"
                  placeholder="John Doe"
                  value={transferData.recipientName}
                  onChange={(e) => setTransferData({ ...transferData, recipientName: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientEmail">Recipient email</Label>
                <Input
                  id="recipientEmail"
                  type="email"
                  placeholder="john@example.com"
                  value={transferData.recipientEmail}
                  onChange={(e) => setTransferData({ ...transferData, recipientEmail: e.target.value })}
                  required
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-md bg-red-50 p-3 text-sm text-red-800">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Review */}
      {step === "review" && (
        <Card>
          <CardHeader>
            <CardTitle>Review Transfer</CardTitle>
            <CardDescription>Confirm the details before sending</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-neutral-200 pb-3">
                <span className="text-neutral-600">You send</span>
                <span className="font-semibold text-neutral-900">
                  {transferData.amount} {transferData.currency}
                </span>
              </div>

              <div className="flex justify-between border-b border-neutral-200 pb-3">
                <span className="text-neutral-600">Transfer fee</span>
                <span className="font-semibold text-neutral-900">
                  {fee.toFixed(2)} {transferData.currency}
                </span>
              </div>

              <div className="flex justify-between border-b border-neutral-200 pb-3">
                <span className="text-neutral-600">Total cost</span>
                <span className="font-semibold text-neutral-900">
                  {totalCost.toFixed(2)} {transferData.currency}
                </span>
              </div>

              <div className="flex justify-between border-b border-neutral-200 pb-3">
                <span className="text-neutral-600">Exchange rate</span>
                <span className="font-semibold text-neutral-900">
                  1 {transferData.currency} = {exchangeRate} {transferData.destinationCurrency}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-600">Recipient gets</span>
                <span className="text-xl font-bold text-primary">
                  {deliveredAmount.toFixed(2)} {transferData.destinationCurrency}
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-neutral-50 p-4">
              <p className="text-sm font-medium text-neutral-900">Sending to:</p>
              <p className="mt-1 text-neutral-700">{transferData.recipientName}</p>
              <p className="text-sm text-neutral-600">{transferData.recipientEmail}</p>
              <p className="text-sm text-neutral-600">{transferData.country}</p>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-md bg-red-50 p-3 text-sm text-red-800">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("details")} className="flex-1 bg-transparent">
                Back
              </Button>
              <Button
                onClick={handleReviewConfirm}
                disabled={isLoading}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Verify */}
      {step === "verify" && (
        <Card>
          <CardHeader>
            <CardTitle>Verify Transaction</CardTitle>
            <CardDescription>Enter the verification code sent to your email</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerifySubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  id="code"
                  placeholder="123456"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  required
                  maxLength={6}
                />
                <p className="text-sm text-neutral-600">We sent a 6-digit code to your email</p>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-md bg-red-50 p-3 text-sm text-red-800">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep("review")} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button type="submit" disabled={isLoading} className="flex-1 bg-primary hover:bg-primary/90">
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify & Send"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Success */}
      {step === "success" && (
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900">Transfer Initiated!</h2>
            <p className="mt-2 text-neutral-600">
              Your transfer of {transferData.amount} {transferData.currency} is being processed
            </p>

            <div className="my-6 rounded-lg bg-neutral-50 p-4">
              <p className="text-sm text-neutral-600">Transaction ID</p>
              <p className="mt-1 font-mono text-sm text-neutral-900">{transactionId}</p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => router.push("/dashboard/transactions")}
                className="w-full bg-primary hover:bg-primary/90"
              >
                View Transaction
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStep("details")
                  setTransferData({
                    recipientEmail: "",
                    recipientName: "",
                    amount: "",
                    currency: "USD",
                    destinationCurrency: "EUR",
                    country: "Germany",
                  })
                  setVerificationCode("")
                }}
                className="w-full bg-transparent"
              >
                Send Another
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
