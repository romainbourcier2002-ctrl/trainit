/**
 * Database types. Hand-written to match supabase/migrations for now.
 * Once the Supabase project exists, regenerate with:
 *   npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.ts
 */

type Timestamp = string;

type Table<Row, Required extends keyof Row = never> = {
  Row: Row;
  Insert: Partial<Row> & Pick<Row, Required>;
  Update: Partial<Row>;
  Relationships: [];
};

export type UserRole = "athlete" | "coach" | "admin";
export type VerificationStatus = "pending" | "verified" | "rejected";
export type SubscriptionPlan = "starter" | "essentiel" | "premium";
export type SubscriptionStatus =
  | "none"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "unpaid";
export type LocationType = "domicile" | "exterieur" | "salle" | "visio";
export type BookingStatus =
  | "pending_payment"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "refunded"
  | "disputed";
export type PackPurchaseStatus = "pending_payment" | "paid" | "refunded" | "cancelled";

export type ProfileRow = {
  id: string;
  role: UserRole;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  avatar_path: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type CoachRow = {
  id: string;
  slug: string;
  headline: string | null;
  bio: string | null;
  city: string;
  postal_code: string | null;
  sports: string[];
  verification_status: VerificationStatus;
  verified_at: Timestamp | null;
  is_published: boolean;
  stripe_account_id: string | null;
  stripe_charges_enabled: boolean;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_plan: SubscriptionPlan | null;
  subscription_status: SubscriptionStatus;
  display_name: string | null;
  main_sport: string | null;
  neighborhood: string | null;
  photo_path: string | null;
  years_experience: number | null;
  cancellation_hours: number;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type DiplomaRow = {
  id: string;
  coach_id: string;
  title: string;
  issuer: string | null;
  obtained_on: string | null;
  card_number: string | null;
  document_path: string | null;
  status: VerificationStatus;
  reviewed_at: Timestamp | null;
  reviewer_note: string | null;
  created_at: Timestamp;
};

export type ServiceRow = {
  id: string;
  coach_id: string;
  title: string;
  description: string | null;
  sport: string;
  duration_minutes: number;
  price_cents: number;
  location_type: LocationType;
  is_active: boolean;
  created_at: Timestamp;
};

export type AvailabilitySlotRow = {
  id: string;
  coach_id: string;
  starts_at: Timestamp;
  ends_at: Timestamp;
  is_booked: boolean;
};

export type BookingRow = {
  id: string;
  athlete_id: string;
  coach_id: string;
  service_id: string;
  slot_id: string | null;
  starts_at: Timestamp;
  ends_at: Timestamp;
  status: BookingStatus;
  price_cents: number;
  platform_fee_cents: number;
  pin_attempts: number;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  stripe_charge_id: string | null;
  stripe_transfer_id: string | null;
  pack_purchase_id: string | null;
  completed_at: Timestamp | null;
  cancelled_at: Timestamp | null;
  cancelled_by: UserRole | null;
  admin_note: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type ReviewRow = {
  id: string;
  booking_id: string;
  coach_id: string;
  athlete_id: string;
  author_name: string;
  rating_pedagogy: number;
  rating_punctuality: number;
  rating_listening: number;
  rating_results: number;
  comment: string | null;
  service_title: string | null;
  is_hidden: boolean;
  created_at: Timestamp;
};

export type PackRow = {
  id: string;
  coach_id: string;
  service_id: string;
  title: string;
  session_count: number;
  price_cents: number;
  validity_months: number;
  is_active: boolean;
  created_at: Timestamp;
};

export type PackPurchaseRow = {
  id: string;
  athlete_id: string;
  coach_id: string;
  pack_id: string;
  service_id: string;
  title: string;
  session_count: number;
  price_cents: number;
  validity_months: number;
  status: PackPurchaseStatus;
  expires_at: Timestamp | null;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  stripe_charge_id: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type CoachReviewStatsRow = {
  coach_id: string;
  review_count: number;
  rating: number;
  rating_pedagogy: number;
  rating_punctuality: number;
  rating_listening: number;
  rating_results: number;
};

export type BookingPinRow = {
  booking_id: string;
  athlete_id: string;
  pin: string;
  created_at: Timestamp;
};

export type StripeEventRow = {
  id: string;
  type: string;
  received_at: Timestamp;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<ProfileRow, "id">;
      coaches: Table<CoachRow, "id" | "slug">;
      diplomas: Table<DiplomaRow, "coach_id" | "title">;
      services: Table<
        ServiceRow,
        "coach_id" | "title" | "sport" | "duration_minutes" | "price_cents" | "location_type"
      >;
      availability_slots: Table<AvailabilitySlotRow, "coach_id" | "starts_at" | "ends_at">;
      bookings: Table<
        BookingRow,
        "athlete_id" | "coach_id" | "service_id" | "starts_at" | "ends_at" | "price_cents"
      >;
      packs: Table<PackRow, "coach_id" | "service_id" | "title" | "session_count" | "price_cents">;
      pack_purchases: Table<
        PackPurchaseRow,
        "athlete_id" | "coach_id" | "pack_id" | "service_id" | "title" | "session_count" | "price_cents" | "validity_months"
      >;
      booking_pins: Table<BookingPinRow, "booking_id" | "athlete_id" | "pin">;
      stripe_events: Table<StripeEventRow, "id" | "type">;
      reviews: Table<
        ReviewRow,
        | "booking_id"
        | "coach_id"
        | "athlete_id"
        | "author_name"
        | "rating_pedagogy"
        | "rating_punctuality"
        | "rating_listening"
        | "rating_results"
      >;
    };
    Views: {
      coach_review_stats: { Row: CoachReviewStatsRow; Relationships: [] };
    };
    Functions: {
      public_diplomas: {
        Args: { p_coach_id: string };
        Returns: { title: string; issuer: string | null; year: number | null }[];
      };
    };
    Enums: {
      user_role: UserRole;
      verification_status: VerificationStatus;
      subscription_plan: SubscriptionPlan;
      subscription_status: SubscriptionStatus;
      location_type: LocationType;
      booking_status: BookingStatus;
      pack_purchase_status: PackPurchaseStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
