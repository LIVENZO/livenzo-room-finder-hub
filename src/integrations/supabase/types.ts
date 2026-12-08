export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      anonymous_chat_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          sender_id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          sender_id: string
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          sender_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "anonymous_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "anonymous_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      anonymous_chat_sessions: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          participant_1: string
          participant_2: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          participant_1: string
          participant_2?: string | null
          status: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          participant_1?: string
          participant_2?: string | null
          status?: string
        }
        Relationships: []
      }
      booking_requests: {
        Row: {
          booking_stage: string | null
          created_at: string
          drop_date: string | null
          drop_time: string | null
          id: string
          property_id: string | null
          room_id: string
          status: string
          stay_duration: number | null
          token_amount: number | null
          token_paid: boolean | null
          token_required: boolean | null
          user_details: string | null
          user_id: string
          user_type: string | null
        }
        ComputedFields: never
        Insert: {
          booking_stage?: string | null
          created_at?: string
          drop_date?: string | null
          drop_time?: string | null
          id?: string
          property_id?: string | null
          room_id: string
          status?: string
          stay_duration?: number | null
          token_amount?: number | null
          token_paid?: boolean | null
          token_required?: boolean | null
          user_details?: string | null
          user_id: string
          user_type?: string | null
        }
        Update: {
          booking_stage?: string | null
          created_at?: string
          drop_date?: string | null
          drop_time?: string | null
          id?: string
          property_id?: string | null
          room_id?: string
          status?: string
          stay_duration?: number | null
          token_amount?: number | null
          token_paid?: boolean | null
          token_required?: boolean | null
          user_details?: string | null
          user_id?: string
          user_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_requests_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_requests_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          created_at: string
          id: string
          message: string | null
          move_in_date: string | null
          owner_id: string
          room_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          move_in_date?: string | null
          owner_id: string
          room_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          move_in_date?: string | null
          owner_id?: string
          room_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean | null
          receiver_id: string
          relationship_id: string | null
          room_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean | null
          receiver_id: string
          relationship_id?: string | null
          room_id: string
          sender_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean | null
          receiver_id?: string
          relationship_id?: string | null
          room_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      complaints: {
        Row: {
          created_at: string
          description: string
          id: string
          owner_id: string
          relationship_id: string
          renter_id: string
          response: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          owner_id: string
          relationship_id: string
          renter_id: string
          response?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          owner_id?: string
          relationship_id?: string
          renter_id?: string
          response?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "complaints_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          archived: boolean | null
          comments: string | null
          created_at: string
          document_type: Database["public"]["Enums"]["document_type"]
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          relationship_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean | null
          comments?: string | null
          created_at?: string
          document_type: Database["public"]["Enums"]["document_type"]
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id?: string
          relationship_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean | null
          comments?: string | null
          created_at?: string
          document_type?: Database["public"]["Enums"]["document_type"]
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          id?: string
          relationship_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      electricity_bills: {
        Row: {
          amount: number
          created_at: string
          cycle_start_date: string
          id: string
          owner_id: string
          relationship_id: string
          renter_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          cycle_start_date?: string
          id?: string
          owner_id: string
          relationship_id: string
          renter_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          cycle_start_date?: string
          id?: string
          owner_id?: string
          relationship_id?: string
          renter_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          room_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          room_id?: string
          user_id?: string
        }
        Relationships: []
      }
      fcm_tokens: {
        Row: {
          created_at: string | null
          id: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fcm_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "safe_profile_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fcm_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      firebase_user_mappings: {
        Row: {
          created_at: string | null
          firebase_uid: string
          id: string
          phone_number: string | null
          supabase_user_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          firebase_uid: string
          id?: string
          phone_number?: string | null
          supabase_user_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          firebase_uid?: string
          id?: string
          phone_number?: string | null
          supabase_user_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      hotspots: {
        Row: {
          city: string | null
          created_at: string
          id: string
          latitude: number
          longitude: number
          name: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          id?: string
          latitude: number
          longitude: number
          name: string
        }
        Update: {
          city?: string | null
          created_at?: string
          id?: string
          latitude?: number
          longitude?: number
          name?: string
        }
        Relationships: []
      }
      manual_payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          notes: string | null
          owner_id: string
          proof_file_name: string | null
          proof_image_url: string | null
          relationship_id: string
          renter_id: string
          status: string
          submitted_at: string
          transaction_id: string | null
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          notes?: string | null
          owner_id: string
          proof_file_name?: string | null
          proof_image_url?: string | null
          relationship_id: string
          renter_id: string
          status?: string
          submitted_at?: string
          transaction_id?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          notes?: string | null
          owner_id?: string
          proof_file_name?: string | null
          proof_image_url?: string | null
          relationship_id?: string
          renter_id?: string
          status?: string
          submitted_at?: string
          transaction_id?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          property_id: string
          read: boolean
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          property_id: string
          read?: boolean
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          property_id?: string
          read?: boolean
          receiver_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      meter_photos: {
        Row: {
          billing_month: string
          created_at: string
          file_size: number
          id: string
          owner_id: string
          photo_name: string
          photo_url: string
          relationship_id: string
          renter_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_month?: string
          created_at?: string
          file_size: number
          id?: string
          owner_id: string
          photo_name: string
          photo_url: string
          relationship_id: string
          renter_id: string
          updated_at?: string
        }
        Update: {
          billing_month?: string
          created_at?: string
          file_size?: number
          id?: string
          owner_id?: string
          photo_name?: string
          photo_url?: string
          relationship_id?: string
          renter_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      notices: {
        Row: {
          archived: boolean | null
          created_at: string
          id: string
          message: string
          owner_id: string
          property_id: string | null
          renter_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          archived?: boolean | null
          created_at?: string
          id?: string
          message: string
          owner_id: string
          property_id?: string | null
          renter_id: string
          title?: string | null
        }
        Update: {
          archived?: boolean | null
          created_at?: string
          id?: string
          message?: string
          owner_id?: string
          property_id?: string | null
          renter_id?: string
          title?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          deep_link_url: string | null
          id: string
          is_read: boolean | null
          message: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deep_link_url?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          title: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          deep_link_url?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "safe_profile_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          restarted_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          restarted_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          restarted_at?: string
          user_id?: string
        }
        Relationships: []
      }
      owner_properties: {
        Row: {
          accommodation_type: string | null
          created_at: string
          hero_images: string[]
          hostel_pg_name: string
          house_number: string | null
          id: string
          is_active: boolean
          is_primary: boolean
          location_latitude: number | null
          location_longitude: number | null
          owner_id: string
          property_location: string | null
          property_name: string | null
          public_id: string | null
          razorpay_merchant_id: string | null
          resident_type: string | null
          total_rental_rooms: number | null
          updated_at: string
          upi_id: string | null
          upi_phone_number: string | null
        }
        ComputedFields: never
        Insert: {
          accommodation_type?: string | null
          created_at?: string
          hero_images?: string[]
          hostel_pg_name: string
          house_number?: string | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          location_latitude?: number | null
          location_longitude?: number | null
          owner_id: string
          property_location?: string | null
          property_name?: string | null
          public_id?: string | null
          razorpay_merchant_id?: string | null
          resident_type?: string | null
          total_rental_rooms?: number | null
          updated_at?: string
          upi_id?: string | null
          upi_phone_number?: string | null
        }
        Update: {
          accommodation_type?: string | null
          created_at?: string
          hero_images?: string[]
          hostel_pg_name?: string
          house_number?: string | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          location_latitude?: number | null
          location_longitude?: number | null
          owner_id?: string
          property_location?: string | null
          property_name?: string | null
          public_id?: string | null
          razorpay_merchant_id?: string | null
          resident_type?: string | null
          total_rental_rooms?: number | null
          updated_at?: string
          upi_id?: string | null
          upi_phone_number?: string | null
        }
        Relationships: []
      }
      owner_upi_details: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          owner_id: string
          qr_code_file_name: string | null
          qr_code_url: string | null
          updated_at: string
          upi_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          owner_id: string
          qr_code_file_name?: string | null
          qr_code_url?: string | null
          updated_at?: string
          upi_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          owner_id?: string
          qr_code_file_name?: string | null
          qr_code_url?: string | null
          updated_at?: string
          upi_id?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          billing_month: string | null
          created_at: string
          due_date: string | null
          electric_bill_amount: number | null
          id: string
          owner_id: string | null
          payment_date: string
          payment_method: string | null
          payment_status: string
          property_id: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          relationship_id: string | null
          rent_id: string | null
          renter_id: string
          status: string
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_month?: string | null
          created_at?: string
          due_date?: string | null
          electric_bill_amount?: number | null
          id?: string
          owner_id?: string | null
          payment_date?: string
          payment_method?: string | null
          payment_status?: string
          property_id?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          relationship_id?: string | null
          rent_id?: string | null
          renter_id: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          billing_month?: string | null
          created_at?: string
          due_date?: string | null
          electric_bill_amount?: number | null
          id?: string
          owner_id?: string | null
          payment_date?: string
          payment_method?: string | null
          payment_status?: string
          property_id?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          relationship_id?: string | null
          rent_id?: string | null
          renter_id?: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_rent_id_fkey"
            columns: ["rent_id"]
            isOneToOne: false
            referencedRelation: "rent_status"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string
          amenities: Json | null
          city: string
          created_at: string
          description: string | null
          id: string
          images: string[] | null
          monthly_rent: number
          name: string
          rooms_available: number
          state: string
          updated_at: string
          user_id: string
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          address: string
          amenities?: Json | null
          city: string
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          monthly_rent: number
          name: string
          rooms_available?: number
          state: string
          updated_at?: string
          user_id: string
          zip_code: string
        }
        Update: {
          address?: string
          amenities?: Json | null
          city?: string
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          monthly_rent?: number
          name?: string
          rooms_available?: number
          state?: string
          updated_at?: string
          user_id?: string
          zip_code?: string
        }
        Relationships: []
      }
      property_clicks: {
        Row: {
          created_at: string
          id: string
          property_id: string
          search_query: string | null
          selected_category: string | null
          source: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          property_id: string
          search_query?: string | null
          selected_category?: string | null
          source?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          property_id?: string
          search_query?: string | null
          selected_category?: string | null
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      property_collaborators: {
        Row: {
          collaborator_id: string
          created_at: string
          id: string
          invited_by: string
          owner_id: string
          property_id: string
          role: Database["public"]["Enums"]["collaborator_role"] | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          collaborator_id: string
          created_at?: string
          id?: string
          invited_by: string
          owner_id: string
          property_id: string
          role?: Database["public"]["Enums"]["collaborator_role"] | null
          status?: string
          updated_at?: string
        }
        Update: {
          collaborator_id?: string
          created_at?: string
          id?: string
          invited_by?: string
          owner_id?: string
          property_id?: string
          role?: Database["public"]["Enums"]["collaborator_role"] | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      referral_events: {
        Row: {
          created_at: string
          id: string
          is_new_user: boolean
          referral_code: string
          referred_id: string
          referrer_id: string
          reward_amount: number
          reward_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_new_user?: boolean
          referral_code: string
          referred_id: string
          referrer_id: string
          reward_amount?: number
          reward_status?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_new_user?: boolean
          referral_code?: string
          referred_id?: string
          referrer_id?: string
          reward_amount?: number
          reward_status?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referral_code: string
          referred_id: string | null
          referrer_id: string
          reward_amount: number | null
          reward_credited_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referral_code: string
          referred_id?: string | null
          referrer_id: string
          reward_amount?: number | null
          reward_credited_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string
          referred_id?: string | null
          referrer_id?: string
          reward_amount?: number | null
          reward_credited_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      relationships: {
        Row: {
          archived: boolean | null
          chat_room_id: string
          created_at: string
          disconnect_auto_approve_at: string | null
          disconnect_requested_at: string | null
          disconnect_requested_by: string | null
          id: string
          owner_id: string
          property_id: string | null
          renter_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean | null
          chat_room_id?: string
          created_at?: string
          disconnect_auto_approve_at?: string | null
          disconnect_requested_at?: string | null
          disconnect_requested_by?: string | null
          id?: string
          owner_id: string
          property_id?: string | null
          renter_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          archived?: boolean | null
          chat_room_id?: string
          created_at?: string
          disconnect_auto_approve_at?: string | null
          disconnect_requested_at?: string | null
          disconnect_requested_by?: string | null
          id?: string
          owner_id?: string
          property_id?: string | null
          renter_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      rent_management: {
        Row: {
          created_at: string
          due_date: string
          id: string
          notification_sent: boolean
          notification_sent_at: string | null
          owner_id: string
          rent_amount: number
          renter_id: string
          status: Database["public"]["Enums"]["rent_status_enum"]
          status_set_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_date: string
          id?: string
          notification_sent?: boolean
          notification_sent_at?: string | null
          owner_id: string
          rent_amount: number
          renter_id: string
          status?: Database["public"]["Enums"]["rent_status_enum"]
          status_set_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_date?: string
          id?: string
          notification_sent?: boolean
          notification_sent_at?: string | null
          owner_id?: string
          rent_amount?: number
          renter_id?: string
          status?: Database["public"]["Enums"]["rent_status_enum"]
          status_set_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rent_management_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "safe_profile_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rent_management_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rent_management_renter_id_fkey"
            columns: ["renter_id"]
            isOneToOne: false
            referencedRelation: "safe_profile_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rent_management_renter_id_fkey"
            columns: ["renter_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rent_status: {
        Row: {
          billing_month: string | null
          created_at: string
          current_amount: number
          due_date: string
          id: string
          last_payment_id: string | null
          relationship_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_month?: string | null
          created_at?: string
          current_amount?: number
          due_date: string
          id?: string
          last_payment_id?: string | null
          relationship_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          billing_month?: string | null
          created_at?: string
          current_amount?: number
          due_date?: string
          id?: string
          last_payment_id?: string | null
          relationship_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rent_status_last_payment_id_fkey"
            columns: ["last_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rent_status_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_agreements: {
        Row: {
          created_at: string | null
          due_date: string | null
          end_date: string | null
          id: string
          maintenance_amount: number | null
          monthly_rent: number
          next_due_date: string | null
          owner_id: string
          owner_property_id: string | null
          property_id: string
          renter_id: string
          security_deposit: number | null
          start_date: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          due_date?: string | null
          end_date?: string | null
          id?: string
          maintenance_amount?: number | null
          monthly_rent: number
          next_due_date?: string | null
          owner_id: string
          owner_property_id?: string | null
          property_id: string
          renter_id: string
          security_deposit?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          due_date?: string | null
          end_date?: string | null
          id?: string
          maintenance_amount?: number | null
          monthly_rent?: number
          next_due_date?: string | null
          owner_id?: string
          owner_property_id?: string | null
          property_id?: string
          renter_id?: string
          security_deposit?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      renters: {
        Row: {
          created_at: string
          id: string
          property_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          property_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          property_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "renters_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_offer_redemptions: {
        Row: {
          bill_amount: number
          coupon_code: string
          device_fingerprint_hash: string
          discount_amount: number
          id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bill_amount: number
          coupon_code: string
          device_fingerprint_hash: string
          discount_amount: number
          id?: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          bill_amount?: number
          coupon_code?: string
          device_fingerprint_hash?: string
          discount_amount?: number
          id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          rating: number
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          rating: number
          room_id: string
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          rating?: number
          room_id?: string
          user_id?: string
        }
        Relationships: []
      }
      rooms: {
        Row: {
          available: boolean
          booking: boolean | null
          created_at: string
          description: string
          facilities: NonNullable<Json>
          hostel_rent: number | null
          house_name: string | null
          house_no: string | null
          id: string
          images: string[] | null
          is_top_room: boolean
          location: string
          location_latitude: number | null
          location_longitude: number | null
          maximum_price: number | null
          media_processing: boolean
          minimum_price: number | null
          owner_id: string
          owner_phone: string
          pg_rent: number | null
          price: number
          property_id: string | null
          property_type: string | null
          room_number: string | null
          title: string
          updated_at: string | null
          videos: string[] | null
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          booking?: boolean | null
          created_at?: string
          description: string
          facilities?: NonNullable<Json>
          hostel_rent?: number | null
          house_name?: string | null
          house_no?: string | null
          id?: string
          images?: string[] | null
          is_top_room?: boolean
          location: string
          location_latitude?: number | null
          location_longitude?: number | null
          maximum_price?: number | null
          media_processing?: boolean
          minimum_price?: number | null
          owner_id: string
          owner_phone: string
          pg_rent?: number | null
          price: number
          property_id?: string | null
          property_type?: string | null
          room_number?: string | null
          title: string
          updated_at?: string | null
          videos?: string[] | null
        }
        Update: {
          available?: boolean
          booking?: boolean | null
          created_at?: string
          description?: string
          facilities?: NonNullable<Json>
          hostel_rent?: number | null
          house_name?: string | null
          house_no?: string | null
          id?: string
          images?: string[] | null
          is_top_room?: boolean
          location?: string
          location_latitude?: number | null
          location_longitude?: number | null
          maximum_price?: number | null
          media_processing?: boolean
          minimum_price?: number | null
          owner_id?: string
          owner_phone?: string
          pg_rent?: number | null
          price?: number
          property_id?: string | null
          property_type?: string | null
          room_number?: string | null
          title?: string
          updated_at?: string | null
          videos?: string[] | null
        }
        Relationships: []
      }
      search_logs: {
        Row: {
          created_at: string
          filters: Json | null
          hotspot_used: string | null
          id: string
          near_me_used: boolean | null
          search_query: string
          selected_category: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters?: Json | null
          hotspot_used?: string | null
          id?: string
          near_me_used?: boolean | null
          search_query?: string
          selected_category?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          filters?: Json | null
          hotspot_used?: string | null
          id?: string
          near_me_used?: boolean | null
          search_query?: string
          selected_category?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          created_at: string | null
          details: Json | null
          event_type: string
          id: string
          ip_address: unknown
          resource_id: string | null
          resource_type: string | null
          severity: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          details?: Json | null
          event_type: string
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          details?: Json | null
          event_type?: string
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      top_rooms: {
        Row: {
          created_at: string
          id: string
          room_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          room_id: string
        }
        Update: {
          created_at?: string
          id?: string
          room_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "top_rooms_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: true
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "top_rooms_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: true
            referencedRelation: "rooms_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      user_behaviour_events: {
        Row: {
          anonymous_session_id: string
          created_at: string
          event_type: string
          id: string
          idempotency_key: string
          room_id: string | null
          search_context: NonNullable<Json>
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id: string
          created_at?: string
          event_type: string
          id?: string
          idempotency_key: string
          room_id?: string | null
          search_context?: NonNullable<Json>
          user_id?: string | null
        }
        Update: {
          anonymous_session_id?: string
          created_at?: string
          event_type?: string
          id?: string
          idempotency_key?: string
          room_id?: string | null
          search_context?: NonNullable<Json>
          user_id?: string | null
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          accommodation_type: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          data_classification: Json | null
          email: string | null
          fcm_token: string | null
          firebase_uid: string | null
          full_name: string | null
          hostel_pg_name: string | null
          house_number: string | null
          id: string
          is_owner_profile_complete: boolean | null
          location_latitude: number | null
          location_longitude: number | null
          phone: string | null
          property_address: Json | null
          property_location: string | null
          property_name: string | null
          public_id: string | null
          razorpay_account_id: string | null
          razorpay_merchant_id: string | null
          resident_type: string | null
          room_number: string | null
          total_rental_rooms: number | null
          updated_at: string
          upi_id: string | null
          upi_phone_number: string | null
        }
        ComputedFields: never
        Insert: {
          accommodation_type?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          data_classification?: Json | null
          email?: string | null
          fcm_token?: string | null
          firebase_uid?: string | null
          full_name?: string | null
          hostel_pg_name?: string | null
          house_number?: string | null
          id?: string
          is_owner_profile_complete?: boolean | null
          location_latitude?: number | null
          location_longitude?: number | null
          phone?: string | null
          property_address?: Json | null
          property_location?: string | null
          property_name?: string | null
          public_id?: string | null
          razorpay_account_id?: string | null
          razorpay_merchant_id?: string | null
          resident_type?: string | null
          room_number?: string | null
          total_rental_rooms?: number | null
          updated_at?: string
          upi_id?: string | null
          upi_phone_number?: string | null
        }
        Update: {
          accommodation_type?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          data_classification?: Json | null
          email?: string | null
          fcm_token?: string | null
          firebase_uid?: string | null
          full_name?: string | null
          hostel_pg_name?: string | null
          house_number?: string | null
          id?: string
          is_owner_profile_complete?: boolean | null
          location_latitude?: number | null
          location_longitude?: number | null
          phone?: string | null
          property_address?: Json | null
          property_location?: string | null
          property_name?: string | null
          public_id?: string | null
          razorpay_account_id?: string | null
          razorpay_merchant_id?: string | null
          resident_type?: string | null
          room_number?: string | null
          total_rental_rooms?: number | null
          updated_at?: string
          upi_id?: string | null
          upi_phone_number?: string | null
        }
        Relationships: []
      }
      user_role_assignments: {
        Row: {
          created_at: string
          email: string | null
          google_id: string | null
          id: string
          phone: string | null
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          google_id?: string | null
          id?: string
          phone?: string | null
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          google_id?: string | null
          id?: string
          phone?: string | null
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      rooms_public_view: {
        Row: {
          available: boolean | null
          booking: boolean | null
          created_at: string | null
          description: string | null
          facilities: Json | null
          house_name: string | null
          house_no: string | null
          id: string | null
          images: string[] | null
          location: string | null
          location_latitude: number | null
          location_longitude: number | null
          owner_id: string | null
          owner_phone: string | null
          price: number | null
          title: string | null
          updated_at: string | null
          videos: string[] | null
        }
        ComputedFields: never
        Insert: {
          available?: boolean | null
          booking?: boolean | null
          created_at?: string | null
          description?: string | null
          facilities?: Json | null
          house_name?: string | null
          house_no?: string | null
          id?: string | null
          images?: string[] | null
          location?: string | null
          location_latitude?: number | null
          location_longitude?: number | null
          owner_id?: string | null
          owner_phone?: string | null
          price?: number | null
          title?: string | null
          updated_at?: string | null
          videos?: string[] | null
        }
        Update: {
          available?: boolean | null
          booking?: boolean | null
          created_at?: string | null
          description?: string | null
          facilities?: Json | null
          house_name?: string | null
          house_no?: string | null
          id?: string | null
          images?: string[] | null
          location?: string | null
          location_latitude?: number | null
          location_longitude?: number | null
          owner_id?: string | null
          owner_phone?: string | null
          price?: number | null
          title?: string | null
          updated_at?: string | null
          videos?: string[] | null
        }
        Relationships: []
      }
      safe_profile_view: {
        Row: {
          avatar_url: string | null
          full_name: string | null
          id: string | null
          public_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          full_name?: string | null
          id?: string | null
          public_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          full_name?: string | null
          id?: string | null
          public_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      add_owner_property: {
        Args: {
          p_accommodation_type?: string
          p_hostel_pg_name: string
          p_house_number?: string
          p_location_latitude?: number
          p_location_longitude?: number
          p_property_location?: string
          p_property_name?: string
          p_razorpay_merchant_id?: string
          p_resident_type?: string
          p_total_rental_rooms?: number
          p_upi_id?: string
          p_upi_phone_number?: string
        }
        Returns: {
          accommodation_type: string | null
          created_at: string
          hero_images: string[]
          hostel_pg_name: string
          house_number: string | null
          id: string
          is_active: boolean
          is_primary: boolean
          location_latitude: number | null
          location_longitude: number | null
          owner_id: string
          property_location: string | null
          property_name: string | null
          public_id: string | null
          razorpay_merchant_id: string | null
          resident_type: string | null
          total_rental_rooms: number | null
          updated_at: string
          upi_id: string | null
          upi_phone_number: string | null
        }
        SetofOptions: {
          from: "*"
          to: "owner_properties"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      apply_referral_code: {
        Args: { p_referral_code: string }
        Returns: boolean
      }
      archive_previous_connection_data: {
        Args: { new_owner_id: string; renter_user_id: string }
        Returns: undefined
      }
      auto_approve_disconnect_requests: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      can_access_owner_contact: {
        Args: { room_owner_id: string }
        Returns: boolean
      }
      can_access_user_profile: {
        Args: { target_user_id: string }
        Returns: boolean
      }
      check_google_role_conflict: {
        Args: {
          email_param: string
          google_id_param: string
          requested_role: string
        }
        Returns: boolean
      }
      check_phone_role_conflict: {
        Args: { phone_param: string; requested_role: string }
        Returns: {
          existing_role: string
          has_conflict: boolean
        }[]
      }
      cleanup_stale_waiting_sessions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      create_document_record: {
        Args: {
          p_document_type: string
          p_file_name: string
          p_file_path: string
          p_file_size: number
          p_file_type: string
          p_relationship_id: string
        }
        Returns: {
          archived: boolean | null
          comments: string | null
          created_at: string
          document_type: Database["public"]["Enums"]["document_type"]
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          relationship_id: string
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "documents"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_owner_notice: {
        Args: { p_message: string; p_renter_id: string; p_title?: string }
        Returns: {
          archived: boolean | null
          created_at: string
          id: string
          message: string
          owner_id: string
          property_id: string | null
          renter_id: string
          title: string | null
        }
        SetofOptions: {
          from: "*"
          to: "notices"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_referral_event: {
        Args: { p_referral_code: string }
        Returns: Json
      }
      ensure_unique_public_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      find_or_create_anonymous_chat: {
        Args: { user_id_param: string }
        Returns: string
      }
      generate_public_id: { Args: Record<PropertyKey, never>; Returns: string }
      generate_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_active_renter_relationships: {
        Args: { renter_user_id: string }
        Returns: {
          archived: boolean
          chat_room_id: string
          created_at: string
          disconnect_auto_approve_at: string
          disconnect_requested_at: string
          disconnect_requested_by: string
          id: string
          owner_id: string
          renter_id: string
          status: string
          updated_at: string
        }[]
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_my_collaborations: {
        Args: Record<PropertyKey, never>
        Returns: {
          collaborator_avatar: string
          collaborator_id: string
          collaborator_name: string
          created_at: string
          i_am: string
          id: string
          owner_avatar: string
          owner_id: string
          owner_name: string
          property_id: string
          property_name: string
          property_public_id: string
          role: Database["public"]["Enums"]["collaborator_role"]
          status: string
          updated_at: string
        }[]
      }
      get_my_owner_properties: {
        Args: Record<PropertyKey, never>
        Returns: {
          accommodation_type: string
          created_at: string
          hostel_pg_name: string
          house_number: string
          id: string
          is_active: boolean
          is_primary: boolean
          location_latitude: number
          location_longitude: number
          my_role: string
          owner_id: string
          property_location: string
          property_name: string
          public_id: string
          razorpay_merchant_id: string
          resident_type: string
          total_rental_rooms: number
          updated_at: string
          upi_id: string
          upi_phone_number: string
        }[]
      }
      get_or_create_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: {
          referral_code: string
          referral_id: string
        }[]
      }
      get_property_role: {
        Args: { p_property_id: string; p_user_id: string }
        Returns: string
      }
      get_public_room_listings: {
        Args: Record<PropertyKey, never>
        Returns: {
          available: boolean
          created_at: string
          description: string
          facilities: Json
          hostel_rent: number
          house_name: string
          house_no: string
          id: string
          images: string[]
          is_top_room: boolean
          location: string
          location_latitude: number
          location_longitude: number
          maximum_price: number
          minimum_price: number
          owner_id: string
          owner_phone: string
          pg_rent: number
          price: number
          property_type: string
          title: string
          updated_at: string
          videos: string[]
        }[]
      }
      get_referrer_from_code: {
        Args: { p_referral_code: string }
        Returns: string
      }
      get_rent_management_with_reset: {
        Args: { p_owner_id?: string }
        Returns: {
          created_at: string
          due_date: string
          id: string
          notification_sent: boolean
          notification_sent_at: string
          owner_id: string
          rent_amount: number
          renter_id: string
          status: string
          status_set_at: string
          updated_at: string
        }[]
      }
      get_room_details_for_authenticated: {
        Args: Record<PropertyKey, never>
        Returns: {
          available: boolean
          created_at: string
          description: string
          facilities: Json
          house_name: string
          house_no: string
          id: string
          images: string[]
          location: string
          location_latitude: number
          location_longitude: number
          maximum_price: number
          minimum_price: number
          owner_id: string
          owner_phone: string
          price: number
          title: string
          videos: string[]
        }[]
      }
      get_rooms_public: {
        Args: Record<PropertyKey, never>
        Returns: {
          available: boolean
          created_at: string
          description: string
          facilities: Json
          house_name: string
          house_no: string
          id: string
          images: string[]
          location: string
          location_latitude: number
          location_longitude: number
          maximum_price: number
          minimum_price: number
          owner_id: string
          owner_phone: string
          price: number
          title: string
          videos: string[]
        }[]
      }
      get_search_suggestion_catalog: {
        Args: Record<PropertyKey, never>
        Returns: {
          kind: string
          listing_count: number
          name: string
        }[]
      }
      get_top_room_images: {
        Args: { p_limit?: number }
        Returns: {
          image_url: string
          room_id: string
        }[]
      }
      get_user_fcm_tokens: {
        Args: { target_user_id: string }
        Returns: {
          token: string
        }[]
      }
      get_user_role: { Args: { user_uuid: string }; Returns: string }
      has_property_access: {
        Args: { _property_id: string; _user_id: string }
        Returns: boolean
      }
      has_property_edit_access: {
        Args: { _property_id: string; _user_id: string }
        Returns: boolean
      }
      log_profile_access_attempt: {
        Args: { access_granted: boolean; target_user_id: string }
        Returns: undefined
      }
      log_security_event: {
        Args: {
          p_details?: Json
          p_event_type: string
          p_resource_id?: string
          p_resource_type?: string
          p_severity?: string
          p_user_id: string
        }
        Returns: undefined
      }
      respond_collaboration_request: {
        Args: {
          p_action: string
          p_request_id: string
          p_role?: Database["public"]["Enums"]["collaborator_role"]
        }
        Returns: {
          collaborator_id: string
          created_at: string
          id: string
          invited_by: string
          owner_id: string
          property_id: string
          role: Database["public"]["Enums"]["collaborator_role"] | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "property_collaborators"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      revoke_collaborator: {
        Args: { p_request_id: string }
        Returns: undefined
      }
      save_fcm_token: {
        Args: { p_device_id?: string; p_token: string }
        Returns: undefined
      }
      save_property_location: {
        Args: { p_latitude: number; p_longitude: number; p_property_id: string }
        Returns: {
          accommodation_type: string | null
          created_at: string
          hero_images: string[]
          hostel_pg_name: string
          house_number: string | null
          id: string
          is_active: boolean
          is_primary: boolean
          location_latitude: number | null
          location_longitude: number | null
          owner_id: string
          property_location: string | null
          property_name: string | null
          public_id: string | null
          razorpay_merchant_id: string | null
          resident_type: string | null
          total_rental_rooms: number | null
          updated_at: string
          upi_id: string | null
          upi_phone_number: string | null
        }
        SetofOptions: {
          from: "*"
          to: "owner_properties"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      search_property_by_public_id: {
        Args: { search_public_id: string }
        Returns: {
          avatar_url: string
          hostel_pg_name: string
          house_number: string
          owner_id: string
          property_id: string
          property_location: string
          public_id: string
        }[]
      }
      search_public_room_listings: {
        Args: {
          p_bathroom?: boolean
          p_cooling_type?: string
          p_food?: string
          p_gender?: string
          p_hotspot_latitude?: number
          p_hotspot_longitude?: number
          p_limit?: number
          p_location_query?: string
          p_max_price?: number
          p_offset?: number
          p_property_type?: string
          p_query?: string
          p_relax_location?: boolean
          p_room_type?: string
          p_wifi?: boolean
        }
        Returns: {
          available: boolean
          created_at: string
          description: string
          distance_km: number
          facilities: Json
          hostel_rent: number
          house_name: string
          house_no: string
          id: string
          images: string[]
          is_top_room: boolean
          location: string
          location_latitude: number
          location_longitude: number
          maximum_price: number
          minimum_price: number
          owner_id: string
          owner_phone: string
          pg_rent: number
          price: number
          property_type: string
          search_score: number
          title: string
          updated_at: string
          videos: string[]
        }[]
      }
      search_user_by_public_id: {
        Args: { search_public_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          public_id: string
        }[]
      }
      send_collaboration_request: {
        Args: { p_property_public_id: string }
        Returns: {
          collaborator_id: string
          created_at: string
          id: string
          invited_by: string
          owner_id: string
          property_id: string
          role: Database["public"]["Enums"]["collaborator_role"] | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "property_collaborators"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_renter_monthly_rent: {
        Args: {
          p_monthly_rent: number
          p_next_due_date?: string
          p_renter_id: string
        }
        Returns: Json
      }
      submit_complaint: {
        Args: {
          p_description: string
          p_owner_id: string
          p_relationship_id: string
          p_title: string
        }
        Returns: {
          created_at: string
          description: string
          id: string
          owner_id: string
          relationship_id: string
          renter_id: string
          response: string | null
          status: string
          title: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "complaints"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      toggle_top_room: {
        Args: { p_is_top: boolean; p_room_id: string }
        Returns: undefined
      }
      update_room_availability_for_owner: {
        Args: { is_available: boolean; room_id: string }
        Returns: undefined
      }
      user_accessible_property_ids: {
        Args: { _user_id: string }
        Returns: string[]
      }
      validate_relationship_access: {
        Args: { relationship_uuid: string; user_uuid: string }
        Returns: boolean
      }
      validate_sensitive_operation: {
        Args: { operation_type: string; user_uuid: string }
        Returns: boolean
      }
    }
    Enums: {
      collaborator_role: "manager" | "viewer"
      document_type:
        | "id_proof"
        | "rental_agreement"
        | "utility_bill"
        | "income_proof"
        | "other"
        | "lease_agreement"
        | "reference"
      rent_payment_status: "pending" | "paid" | "unpaid"
      rent_status_enum: "paid" | "unpaid" | "pending"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      collaborator_role: ["manager", "viewer"],
      document_type: [
        "id_proof",
        "rental_agreement",
        "utility_bill",
        "income_proof",
        "other",
        "lease_agreement",
        "reference",
      ],
      rent_payment_status: ["pending", "paid", "unpaid"],
      rent_status_enum: ["paid", "unpaid", "pending"],
    },
  },
} as const
