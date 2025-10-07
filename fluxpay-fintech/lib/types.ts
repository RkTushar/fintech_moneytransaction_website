export interface Profile {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  kyc_status: "pending" | "in_progress" | "verified" | "rejected"
  kyc_submitted_at: string | null
  kyc_verified_at: string | null
  created_at: string
  updated_at: string
}

export interface Recipient {
  id: string
  user_id: string
  name: string
  email: string
  phone: string | null
  country: string
  bank_name: string | null
  account_number: string | null
  swift_code: string | null
  iban: string | null
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: string
  user_id: string
  recipient_id: string | null
  recipient_email: string
  recipient_name: string
  amount: number
  currency: string
  destination_currency: string
  exchange_rate: number | null
  delivered_amount: number | null
  fee: number
  status: "processing" | "completed" | "failed" | "cancelled"
  idempotency_key: string | null
  estimated_delivery: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface KYCDocument {
  id: string
  user_id: string
  document_type: "passport" | "drivers_license" | "national_id" | "proof_of_address"
  document_url: string
  status: "pending" | "approved" | "rejected"
  rejection_reason: string | null
  uploaded_at: string
  reviewed_at: string | null
}
