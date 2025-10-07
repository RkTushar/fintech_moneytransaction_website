import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowUpRight, Clock, CheckCircle2, Send } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch recent transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  // Calculate stats
  const totalSent = transactions?.reduce((sum, t) => sum + Number(t.amount), 0) || 0
  const completedCount = transactions?.filter((t) => t.status === "completed").length || 0
  const processingCount = transactions?.filter((t) => t.status === "processing").length || 0

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">
          Welcome back, {profile?.full_name?.split(" ")[0] || "there"}!
        </h1>
        <p className="mt-2 text-neutral-600">Here's an overview of your FluxPay account</p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-neutral-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-600">Total Sent</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neutral-900">${totalSent.toFixed(2)}</div>
            <p className="text-xs text-neutral-600">Across {transactions?.length || 0} transactions</p>
          </CardContent>
        </Card>

        <Card className="border-neutral-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-600">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neutral-900">{completedCount}</div>
            <p className="text-xs text-neutral-600">Successful transfers</p>
          </CardContent>
        </Card>

        <Card className="border-neutral-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-600">Processing</CardTitle>
            <Clock className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neutral-900">{processingCount}</div>
            <p className="text-xs text-neutral-600">In progress</p>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Quick Send</CardTitle>
            <Send className="h-4 w-4 text-white" />
          </CardHeader>
          <CardContent>
            <Button asChild variant="secondary" className="mt-2 w-full">
              <Link href="/dashboard/send">Send Money</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* KYC Status Banner */}
      {profile?.kyc_status !== "verified" && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-amber-900">Complete your verification</h3>
              <p className="mt-1 text-sm text-amber-800">
                Verify your identity to unlock higher transfer limits and faster processing
              </p>
            </div>
            <Button asChild className="bg-amber-600 hover:bg-amber-700">
              <Link href="/dashboard/settings?tab=kyc">Verify Now</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Recent Transactions */}
      <Card className="border-neutral-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold text-neutral-900">Recent Transactions</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/transactions">View all</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {transactions && transactions.length > 0 ? (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between border-b border-neutral-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full",
                        transaction.status === "completed" ? "bg-green-100" : "bg-amber-100",
                      )}
                    >
                      {transaction.status === "completed" ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-amber-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900">{transaction.recipient_name}</p>
                      <p className="text-sm text-neutral-600">
                        {new Date(transaction.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-neutral-900">
                      {transaction.amount} {transaction.currency}
                    </p>
                    <p className="text-sm capitalize text-neutral-600">{transaction.status}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <Send className="mx-auto h-12 w-12 text-neutral-400" />
              <h3 className="mt-4 font-semibold text-neutral-900">No transactions yet</h3>
              <p className="mt-2 text-sm text-neutral-600">Start by sending your first transfer</p>
              <Button asChild className="mt-4 bg-primary hover:bg-primary/90">
                <Link href="/dashboard/send">Send Money</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
