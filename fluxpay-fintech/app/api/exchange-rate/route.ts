import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    // Verify authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { fromCurrency, toCurrency, amount } = body

    if (!fromCurrency || !toCurrency || !amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Simulate exchange rate calculation
    // In production, this would call a real exchange rate API
    const exchangeRates: Record<string, Record<string, number>> = {
      USD: { EUR: 0.92, GBP: 0.79, INR: 83.12, MXN: 17.05 },
      EUR: { USD: 1.09, GBP: 0.86, INR: 90.35, MXN: 18.54 },
      GBP: { USD: 1.27, EUR: 1.16, INR: 105.23, MXN: 21.63 },
    }

    const rate = exchangeRates[fromCurrency]?.[toCurrency] || 1
    const fee = 3.99
    const deliveredAmount = Number.parseFloat(amount) * rate
    const totalCost = Number.parseFloat(amount) + fee

    return NextResponse.json({
      fromCurrency,
      toCurrency,
      amount: Number.parseFloat(amount),
      exchangeRate: rate,
      fee,
      deliveredAmount: Number.parseFloat(deliveredAmount.toFixed(2)),
      totalCost: Number.parseFloat(totalCost.toFixed(2)),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Exchange rate error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
