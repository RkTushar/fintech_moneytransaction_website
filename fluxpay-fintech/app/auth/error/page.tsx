import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

export default async function AuthErrorPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-primary">FluxPay</h1>
          </Link>
        </div>

        <Card className="border-neutral-200 shadow-lg">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Authentication Error</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-800">
                {params?.error ? `Error: ${params.error}` : "An unexpected authentication error occurred."}
              </p>
            </div>

            <div className="space-y-3">
              <Button asChild className="h-11 w-full bg-primary text-white hover:bg-primary/90">
                <Link href="/auth/login">Try logging in again</Link>
              </Button>

              <Button asChild variant="outline" className="h-11 w-full bg-transparent">
                <Link href="/">Go to homepage</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
