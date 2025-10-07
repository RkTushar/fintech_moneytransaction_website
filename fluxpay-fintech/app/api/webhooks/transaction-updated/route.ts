import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    // Verify webhook signature (in production, verify the webhook is from your payment processor)
    const signature = request.headers.get("x-webhook-signature")

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 401 })
    }

    const body = await request.json()
    const { transactionId, status, deliveredAmount, fee } = body

    if (!transactionId || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const updateData: Record<string, unknown> = {
      status,
      updated_at: new Date().toISOString(),
    }

    if (deliveredAmount) {
      updateData.delivered_amount = deliveredAmount
    }

    if (fee) {
      updateData.fee = fee
    }

    if (status === "completed") {
      updateData.completed_at = new Date().toISOString()
    }

    const { data: transaction, error } = await supabase
      .from("transactions")
      .update(updateData)
      .eq("id", transactionId)
      .select()
      .single()

    if (error) {
      console.error("[v0] Webhook transaction update error:", error)
      return NextResponse.json({ error: "Transaction update failed" }, { status: 500 })
    }

    // In production, you might want to send notifications here
    console.log("[v0] Transaction updated via webhook:", transaction.id, transaction.status)

    return NextResponse.json({
      success: true,
      message: "Transaction updated successfully",
    })
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
