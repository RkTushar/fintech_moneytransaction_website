"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import { Loader2, Upload, CheckCircle2, AlertCircle, Shield } from "lucide-react"
import type { Profile } from "@/lib/types"
import { useSearchParams } from "next/navigation"

export default function SettingsPage() {
  const searchParams = useSearchParams()
  const defaultTab = searchParams.get("tab") || "profile"

  const [activeTab, setActiveTab] = useState(defaultTab)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [profileForm, setProfileForm] = useState({
    full_name: "",
    phone: "",
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()

    if (data) {
      setProfile(data)
      setProfileForm({
        full_name: data.full_name || "",
        phone: data.phone || "",
      })
    }
    setIsLoading(false)
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage(null)

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profileForm.full_name,
        phone: profileForm.phone,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    if (error) {
      setMessage({ type: "error", text: "Failed to update profile" })
    } else {
      setMessage({ type: "success", text: "Profile updated successfully" })
      fetchProfile()
    }

    setIsSaving(false)
  }

  const handleKYCSubmit = async () => {
    setIsSaving(true)
    setMessage(null)

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    // Update KYC status to in_progress
    const { error } = await supabase
      .from("profiles")
      .update({
        kyc_status: "in_progress",
        kyc_submitted_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    if (error) {
      setMessage({ type: "error", text: "Failed to submit KYC" })
    } else {
      setMessage({ type: "success", text: "KYC documents submitted for review" })
      fetchProfile()
    }

    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Settings</h1>
        <p className="mt-2 text-neutral-600">Manage your account settings and preferences</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="kyc">
            Verification
            {profile?.kyc_status === "pending" && (
              <Badge variant="secondary" className="ml-2">
                Required
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={profile?.email || ""} disabled className="bg-neutral-50" />
                  <p className="text-sm text-neutral-600">Email cannot be changed</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input
                    id="full_name"
                    value={profileForm.full_name}
                    onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    placeholder="+1234567890"
                  />
                </div>

                {message && (
                  <div
                    className={cn(
                      "flex items-start gap-2 rounded-md p-3 text-sm",
                      message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800",
                    )}
                  >
                    {message.type === "success" ? (
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    )}
                    <p>{message.text}</p>
                  </div>
                )}

                <Button type="submit" disabled={isSaving} className="bg-primary hover:bg-primary/90">
                  {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your password</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current_password">Current Password</Label>
                <Input id="current_password" type="password" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new_password">New Password</Label>
                <Input id="new_password" type="password" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm_password">Confirm New Password</Label>
                <Input id="confirm_password" type="password" />
              </div>

              <Button className="bg-primary hover:bg-primary/90">Update Password</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900">2FA Status</p>
                    <p className="text-sm text-neutral-600">Not enabled</p>
                  </div>
                </div>
                <Button variant="outline" className="bg-transparent">
                  Enable 2FA
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* KYC Tab */}
        <TabsContent value="kyc" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Identity Verification</CardTitle>
                  <CardDescription>Verify your identity to unlock full features</CardDescription>
                </div>
                <Badge
                  variant={
                    profile?.kyc_status === "verified"
                      ? "default"
                      : profile?.kyc_status === "in_progress"
                        ? "secondary"
                        : "outline"
                  }
                  className="capitalize"
                >
                  {profile?.kyc_status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {profile?.kyc_status === "verified" ? (
                <div className="rounded-lg bg-green-50 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Verification Complete</p>
                      <p className="mt-1 text-sm text-green-800">
                        Your identity has been verified. You have access to all features.
                      </p>
                      {profile.kyc_verified_at && (
                        <p className="mt-2 text-xs text-green-700">
                          Verified on {new Date(profile.kyc_verified_at).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : profile?.kyc_status === "in_progress" ? (
                <div className="rounded-lg bg-amber-50 p-4">
                  <div className="flex items-start gap-3">
                    <Loader2 className="h-5 w-5 flex-shrink-0 animate-spin text-amber-600" />
                    <div>
                      <p className="font-medium text-amber-900">Verification In Progress</p>
                      <p className="mt-1 text-sm text-amber-800">
                        We're reviewing your documents. This usually takes 1-2 business days.
                      </p>
                      {profile.kyc_submitted_at && (
                        <p className="mt-2 text-xs text-amber-700">
                          Submitted on {new Date(profile.kyc_submitted_at).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-neutral-900">Why verify your identity?</h3>
                      <ul className="mt-2 space-y-2 text-sm text-neutral-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          Higher transfer limits
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          Faster processing times
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          Access to all features
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          Enhanced account security
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-3 border-t border-neutral-200 pt-4">
                      <h3 className="font-semibold text-neutral-900">Required Documents</h3>

                      <div className="space-y-3">
                        <div className="rounded-lg border border-neutral-200 p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-neutral-900">Government-issued ID</p>
                              <p className="text-sm text-neutral-600">Passport, driver's license, or national ID</p>
                            </div>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Upload className="mr-2 h-4 w-4" />
                              Upload
                            </Button>
                          </div>
                        </div>

                        <div className="rounded-lg border border-neutral-200 p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-neutral-900">Proof of Address</p>
                              <p className="text-sm text-neutral-600">Utility bill or bank statement (last 3 months)</p>
                            </div>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Upload className="mr-2 h-4 w-4" />
                              Upload
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-neutral-50 p-4">
                      <p className="text-sm text-neutral-700">
                        <strong>Privacy Notice:</strong> Your documents are encrypted in transit and at rest. We use a
                        third-party provider for verification. Documents are stored securely for 5 years as required by
                        law.
                      </p>
                    </div>
                  </div>

                  {message && (
                    <div
                      className={cn(
                        "flex items-start gap-2 rounded-md p-3 text-sm",
                        message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800",
                      )}
                    >
                      {message.type === "success" ? (
                        <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="h-5 w-5 flex-shrink-0" />
                      )}
                      <p>{message.text}</p>
                    </div>
                  )}

                  <Button
                    onClick={handleKYCSubmit}
                    disabled={isSaving}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Submit for Verification
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
