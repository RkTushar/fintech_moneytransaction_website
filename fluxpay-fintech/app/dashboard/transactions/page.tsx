import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Clock, XCircle, ArrowUpRight } from "lucide-react"

export default async function TransactionsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-green-600" />
      case "processing":
        return <Clock className="h-5 w-5 text-amber-600" />
      case "failed":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-neutral-600" />
    }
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Transactions</h1>
          <p className="mt-2 text-neutral-600">View and manage your transfer history</p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link href="/dashboard/send">Send Money</Link>
        </Button>
      </div>

      {transactions && transactions.length > 0 ? (
        <div className="grid gap-4">
          {transactions.map((transaction) => (
            <Card key={transaction.id} className="border-neutral-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full",
                        transaction.status === "completed"
                          ? "bg-green-100"
                          : transaction.status === "processing"
                            ? "bg-amber-100"
                            : "bg-red-100",
                      )}
                    >
                      {getStatusIcon(transaction.status)}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-neutral-900">{transaction.recipient_name}</h3>
                        {getStatusBadge(transaction.status)}
                      </div>
                      <p className="text-sm text-neutral-600">{transaction.recipient_email}</p>
                      <p className="text-sm text-neutral-600">
                        {new Date(transaction.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      {transaction.estimated_delivery && transaction.status === "processing" && (
                        <p className="text-sm text-amber-600">
                          Est. delivery:{" "}
                          {new Date(transaction.estimated_delivery).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold text-neutral-900">
                      {transaction.amount} {transaction.currency}
                    </p>
                    <p className="text-sm text-neutral-600">
                      → {transaction.delivered_amount?.toFixed(2)} {transaction.destination_currency}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">Fee: ${transaction.fee}</p>
                    <Button asChild variant="ghost" size="sm" className="mt-2">
                      <Link href={`/dashboard/transactions/${transaction.id}`}>
                        View Details
                        <ArrowUpRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-neutral-200">
          <CardContent className="py-16 text-center">
            <Clock className="mx-auto h-16 w-16 text-neutral-400" />
            <h3 className="mt-4 text-xl font-semibold text-neutral-900">No transactions yet</h3>
            <p className="mt-2 text-neutral-600">Start by sending your first transfer</p>
            <Button asChild className="mt-6 bg-primary hover:bg-primary/90">
              <Link href="/dashboard/send">Send Money</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
