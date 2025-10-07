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

    const { data: recipients, error } = await supabase
      .from("recipients")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json({ recipients })
  } catch (error) {
    console.error("[v0] Recipients fetch error:", error)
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
    const { name, email, phone, country, bankName, accountNumber, swiftCode, iban } = body

    if (!name || !email || !country) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { data: recipient, error } = await supabase
      .from("recipients")
      .insert({
        user_id: user.id,
        name,
        email,
        phone,
        country,
        bank_name: bankName,
        account_number: accountNumber,
        swift_code: swiftCode,
        iban,
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({
      recipient,
      message: "Recipient created successfully",
    })
  } catch (error) {
    console.error("[v0] Recipient creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
