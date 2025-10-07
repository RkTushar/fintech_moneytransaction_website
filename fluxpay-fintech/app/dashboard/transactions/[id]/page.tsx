import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Clock, Download } from "lucide-react"
import { notFound } from "next/navigation"

export default async function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: transaction } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (!transaction) {
    notFound()
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      completed: "default",
      processing: "secondary",
      failed: "destructive",
      cancelled: "outline",
    }

    return (
      <Badge variant={variants[status] || "outline"} className="capitalize">
        {status}
      </Badge>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/dashboard/transactions">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Transaction Details</h1>
          <p className="mt-1 text-neutral-600">Transaction ID: {transaction.id}</p>
        </div>
      </div>

      <Card className="border-neutral-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Transfer Information</CardTitle>
            {getStatusBadge(transaction.status)}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm text-neutral-600">Amount Sent</p>
              <p className="mt-1 text-2xl font-bold text-neutral-900">
                {transaction.amount} {transaction.currency}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">Amount Received</p>
              <p className="mt-1 text-2xl font-bold text-primary">
                {transaction.delivered_amount?.toFixed(2)} {transaction.destination_currency}
              </p>
            </div>
          </div>

          <div className="space-y-3 border-t border-neutral-200 pt-4">
            <div className="flex justify-between">
              <span className="text-neutral-600">Transfer Fee</span>
              <span className="font-medium text-neutral-900">
                ${transaction.fee} {transaction.currency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Exchange Rate</span>
              <span className="font-medium text-neutral-900">
                1 {transaction.currency} = {transaction.exchange_rate} {transaction.destination_currency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Total Cost</span>
              <span className="font-semibold text-neutral-900">
                {(Number(transaction.amount) + Number(transaction.fee)).toFixed(2)} {transaction.currency}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle>Recipient Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-sm text-neutral-600">Name</p>
            <p className="mt-1 font-medium text-neutral-900">{transaction.recipient_name}</p>
          </div>
          <div>
            <p className="text-sm text-neutral-600">Email</p>
            <p className="mt-1 font-medium text-neutral-900">{transaction.recipient_email}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle>Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div className="h-full w-0.5 bg-neutral-200" />
              </div>
              <div className="pb-8">
                <p className="font-medium text-neutral-900">Transfer Initiated</p>
                <p className="text-sm text-neutral-600">
                  {new Date(transaction.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full",
                    transaction.status === "completed" ? "bg-green-100" : "bg-amber-100",
                  )}
                >
                  {transaction.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Clock className="h-5 w-5 text-amber-600" />
                  )}
                </div>
              </div>
              <div>
                <p className="font-medium text-neutral-900">
                  {transaction.status === "completed" ? "Transfer Completed" : "Processing"}
                </p>
                {transaction.status === "completed" && transaction.completed_at ? (
                  <p className="text-sm text-neutral-600">
                    {new Date(transaction.completed_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                ) : (
                  <p className="text-sm text-neutral-600">
                    Estimated delivery:{" "}
                    {transaction.estimated_delivery
                      ? new Date(transaction.estimated_delivery).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Soon"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1 bg-transparent">
          <Download className="mr-2 h-4 w-4" />
          Download Receipt
        </Button>
        <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
          <Link href="/dashboard/send">Send Again</Link>
        </Button>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
