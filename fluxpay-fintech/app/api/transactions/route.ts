import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const limit = searchParams.get("limit") || "50"

    let query = supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(Number.parseInt(limit))

    if (status) {
      query = query.eq("status", status)
    }

    const { data: transactions, error } = await query

    if (error) throw error

    return NextResponse.json({ transactions })
  } catch (error) {
    console.error("[v0] Transactions fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      recipientEmail,
      recipientName,
      amount,
      currency,
      destinationCurrency,
      exchangeRate,
      deliveredAmount,
      fee,
      idempotencyKey,
    } = body

    // Validate required fields
    if (!recipientEmail || !recipientName || !amount || !currency || !destinationCurrency) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check for duplicate transaction using idempotency key
    if (idempotencyKey) {
      const { data: existing } = await supabase
        .from("transactions")
        .select("id")
        .eq("idempotency_key", idempotencyKey)
        .single()

      if (existing) {
        return NextResponse.json({ error: "Duplicate transaction" }, { status: 409 })
      }
    }

    // Create transaction
    const { data: transaction, error } = await supabase
      .from("transactions")
      .insert({
        user_id: user.id,
        recipient_email: recipientEmail,
        recipient_name: recipientName,
        amount: Number.parseFloat(amount),
        currency,
        destination_currency: destinationCurrency,
        exchange_rate: exchangeRate || 1,
        delivered_amount: deliveredAmount || Number.parseFloat(amount),
        fee: fee || 3.99,
        status: "processing",
        idempotency_key: idempotencyKey || crypto.randomUUID(),
        estimated_delivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      })
      .select()
      .single()

    if (error) throw error

    // Simulate async processing (in production, this would trigger a background job)
    setTimeout(async () => {
      await supabase
        .from("transactions")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", transaction.id)
    }, 5000)

    return NextResponse.json({
      transaction,
      message: "Transaction created successfully",
    })
  } catch (error) {
    console.error("[v0] Transaction creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
