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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      calendar_events: {
        Row: {
          all_day: boolean | null
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          end_time: string | null
          id: string
          is_recurring: boolean | null
          location: string | null
          recurrence_rule: string | null
          reminder_minutes: number | null
          start_time: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean | null
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          recurrence_rule?: string | null
          reminder_minutes?: number | null
          start_time: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          all_day?: boolean | null
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          recurrence_rule?: string | null
          reminder_minutes?: number | null
          start_time?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      campaign_recipients: {
        Row: {
          campaign_id: string
          created_at: string | null
          email: string
          id: string
          name: string | null
          sent_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string | null
          email: string
          id?: string
          name?: string | null
          sent_at?: string | null
          status?: string | null
        }
        Update: {
          campaign_id?: string
          created_at?: string | null
          email?: string
          id?: string
          name?: string | null
          sent_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          client_type: string | null
          contact_person: string | null
          created_at: string | null
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          client_type?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          client_type?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      companies: {
        Row: {
          address: string | null
          billing_email: string | null
          company_type: string | null
          created_at: string
          id: string
          logo_url: string | null
          metadata: Json | null
          name: string
          phone: string | null
          updated_at: string
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          billing_email?: string | null
          company_type?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          metadata?: Json | null
          name: string
          phone?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Update: {
          address?: string | null
          billing_email?: string | null
          company_type?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          metadata?: Json | null
          name?: string
          phone?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Relationships: []
      }
      company_members: {
        Row: {
          company_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_members_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          contact_person: string | null
          contract_type: string | null
          created_at: string | null
          email: string | null
          id: string
          industry: string | null
          is_active: boolean | null
          monthly_value: number | null
          name: string
          notes: string | null
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_person?: string | null
          contract_type?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          industry?: string | null
          is_active?: boolean | null
          monthly_value?: number | null
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          contact_person?: string | null
          contract_type?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          industry?: string | null
          is_active?: boolean | null
          monthly_value?: number | null
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      diary_entries: {
        Row: {
          content: string | null
          created_at: string
          entry_date: string
          id: string
          mood: string | null
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          entry_date?: string
          id?: string
          mood?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          entry_date?: string
          id?: string
          mood?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      director_costs: {
        Row: {
          amount: number
          category: string
          created_at: string
          date: string
          id: string
          notes: string | null
          project_id: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          project_id?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          project_id?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "director_costs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "director_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      director_notes: {
        Row: {
          category: string | null
          content: string | null
          created_at: string
          id: string
          is_pinned: boolean | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      director_notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          source: string | null
          source_id: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          source?: string | null
          source_id?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          source?: string | null
          source_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      director_projects: {
        Row: {
          assigned_to: string | null
          client: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          deal_source: string | null
          description: string | null
          due_date: string | null
          estimated_value: number | null
          id: string
          lost_reason: string | null
          next_action: string | null
          next_action_date: string | null
          notes: string | null
          portal_client_id: string | null
          portal_project_id: string | null
          priority: string
          probability_percent: number | null
          site_name: string | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          won_at: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          client?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          deal_source?: string | null
          description?: string | null
          due_date?: string | null
          estimated_value?: number | null
          id?: string
          lost_reason?: string | null
          next_action?: string | null
          next_action_date?: string | null
          notes?: string | null
          portal_client_id?: string | null
          portal_project_id?: string | null
          priority?: string
          probability_percent?: number | null
          site_name?: string | null
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          won_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          client?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          deal_source?: string | null
          description?: string | null
          due_date?: string | null
          estimated_value?: number | null
          id?: string
          lost_reason?: string | null
          next_action?: string | null
          next_action_date?: string | null
          notes?: string | null
          portal_client_id?: string | null
          portal_project_id?: string | null
          priority?: string
          probability_percent?: number | null
          site_name?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          won_at?: string | null
        }
        Relationships: []
      }
      director_sent_emails: {
        Row: {
          body: string
          created_at: string
          id: string
          status: string
          subject: string
          to_email: string
          to_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          status?: string
          subject: string
          to_email: string
          to_name?: string | null
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          status?: string
          subject?: string
          to_email?: string
          to_name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      email_campaigns: {
        Row: {
          body_html: string | null
          body_text: string | null
          created_at: string | null
          created_by: string | null
          id: string
          name: string
          sent_count: number | null
          status: string | null
          subject: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body_html?: string | null
          body_text?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          name: string
          sent_count?: number | null
          status?: string | null
          subject: string
          updated_at?: string | null
        }
        Update: {
          body_html?: string | null
          body_text?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          name?: string
          sent_count?: number | null
          status?: string | null
          subject?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      engineer_certificates: {
        Row: {
          created_at: string
          engineer_id: string
          expiry_date: string | null
          file_name: string | null
          file_path: string | null
          id: string
          issue_date: string | null
          issuer: string | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          engineer_id: string
          expiry_date?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          issue_date?: string | null
          issuer?: string | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          engineer_id?: string
          expiry_date?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          issue_date?: string | null
          issuer?: string | null
          name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "engineer_certificates_engineer_id_fkey"
            columns: ["engineer_id"]
            isOneToOne: false
            referencedRelation: "partner_engineers"
            referencedColumns: ["id"]
          },
        ]
      }
      future_projects: {
        Row: {
          client: string | null
          created_at: string
          description: string | null
          estimated_value: number | null
          id: string
          notes: string | null
          priority: string
          status: string
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client?: string | null
          created_at?: string
          description?: string | null
          estimated_value?: number | null
          id?: string
          notes?: string | null
          priority?: string
          status?: string
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client?: string | null
          created_at?: string
          description?: string | null
          estimated_value?: number | null
          id?: string
          notes?: string | null
          priority?: string
          status?: string
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      internet_providers: {
        Row: {
          account_manager: string | null
          contact_person: string | null
          coverage_areas: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          notes: string | null
          phone: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_manager?: string | null
          contact_person?: string | null
          coverage_areas?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          account_manager?: string | null
          contact_person?: string | null
          coverage_areas?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          address: string | null
          budget_range: string | null
          company_size: string | null
          created_at: string | null
          email: string | null
          flagged_reason: string | null
          id: string
          industry: string | null
          location: string | null
          name: string
          notes: string | null
          phone: string | null
          reviewed_at: string | null
          source: string | null
          status: string | null
          updated_at: string | null
          verified: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          budget_range?: string | null
          company_size?: string | null
          created_at?: string | null
          email?: string | null
          flagged_reason?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          reviewed_at?: string | null
          source?: string | null
          status?: string | null
          updated_at?: string | null
          verified?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          budget_range?: string | null
          company_size?: string | null
          created_at?: string | null
          email?: string | null
          flagged_reason?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          reviewed_at?: string | null
          source?: string | null
          status?: string | null
          updated_at?: string | null
          verified?: string | null
          website?: string | null
        }
        Relationships: []
      }
      logged_call_attachments: {
        Row: {
          call_id: string
          created_at: string
          file_name: string
          id: string
          label: string | null
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          call_id: string
          created_at?: string
          file_name: string
          id?: string
          label?: string | null
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          call_id?: string
          created_at?: string
          file_name?: string
          id?: string
          label?: string | null
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "logged_call_attachments_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "logged_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      logged_call_items: {
        Row: {
          call_id: string
          created_at: string
          description: string
          id: string
          quantity: number
          serial_number: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          call_id: string
          created_at?: string
          description: string
          id?: string
          quantity?: number
          serial_number?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          call_id?: string
          created_at?: string
          description?: string
          id?: string
          quantity?: number
          serial_number?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "logged_call_items_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "logged_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      logged_calls: {
        Row: {
          arrival_at: string | null
          call_ref: string
          change_control: string | null
          city: string | null
          client_email: string | null
          closing_km: number | null
          contact_email: string | null
          contact_number: string | null
          created_at: string
          created_by: string | null
          customer_order_ref: string | null
          departure_at: string | null
          end_customer_company: string
          end_customer_first_name: string | null
          end_customer_last_name: string | null
          engineer_name: string | null
          engineer_user_id: string | null
          fault_description: string | null
          fault_solution: string | null
          id: string
          internal_notes: string | null
          logged_at: string
          logging_contact_email: string | null
          logging_contact_name: string | null
          logging_customer: string | null
          opening_km: number | null
          priority: string
          satisfaction_rating: number | null
          scheduled_at: string | null
          signature_data: string | null
          signed_at: string | null
          signed_by_email: string | null
          signed_by_name: string | null
          signed_ip: string | null
          signed_user_agent: string | null
          signoff_comment: string | null
          signoff_status: string
          signoff_token: string
          sit_number: string | null
          site_address: string | null
          site_survey: Json | null
          special_instructions: string | null
          status: string
          update_emails_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arrival_at?: string | null
          call_ref: string
          change_control?: string | null
          city?: string | null
          client_email?: string | null
          closing_km?: number | null
          contact_email?: string | null
          contact_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_order_ref?: string | null
          departure_at?: string | null
          end_customer_company: string
          end_customer_first_name?: string | null
          end_customer_last_name?: string | null
          engineer_name?: string | null
          engineer_user_id?: string | null
          fault_description?: string | null
          fault_solution?: string | null
          id?: string
          internal_notes?: string | null
          logged_at?: string
          logging_contact_email?: string | null
          logging_contact_name?: string | null
          logging_customer?: string | null
          opening_km?: number | null
          priority?: string
          satisfaction_rating?: number | null
          scheduled_at?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signed_by_email?: string | null
          signed_by_name?: string | null
          signed_ip?: string | null
          signed_user_agent?: string | null
          signoff_comment?: string | null
          signoff_status?: string
          signoff_token?: string
          sit_number?: string | null
          site_address?: string | null
          site_survey?: Json | null
          special_instructions?: string | null
          status?: string
          update_emails_enabled?: boolean
          updated_at?: string
        }
        Update: {
          arrival_at?: string | null
          call_ref?: string
          change_control?: string | null
          city?: string | null
          client_email?: string | null
          closing_km?: number | null
          contact_email?: string | null
          contact_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_order_ref?: string | null
          departure_at?: string | null
          end_customer_company?: string
          end_customer_first_name?: string | null
          end_customer_last_name?: string | null
          engineer_name?: string | null
          engineer_user_id?: string | null
          fault_description?: string | null
          fault_solution?: string | null
          id?: string
          internal_notes?: string | null
          logged_at?: string
          logging_contact_email?: string | null
          logging_contact_name?: string | null
          logging_customer?: string | null
          opening_km?: number | null
          priority?: string
          satisfaction_rating?: number | null
          scheduled_at?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signed_by_email?: string | null
          signed_by_name?: string | null
          signed_ip?: string | null
          signed_user_agent?: string | null
          signoff_comment?: string | null
          signoff_status?: string
          signoff_token?: string
          sit_number?: string | null
          site_address?: string | null
          site_survey?: Json | null
          special_instructions?: string | null
          status?: string
          update_emails_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      packages: {
        Row: {
          billing_cycle: string | null
          contract_end: string | null
          contract_start: string | null
          created_at: string | null
          customer_id: string | null
          customer_name: string | null
          description: string | null
          id: string
          notes: string | null
          package_name: string
          package_type: string | null
          price: number | null
          provider_id: string | null
          provider_name: string
          provider_type: string
          speed: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          billing_cycle?: string | null
          contract_end?: string | null
          contract_start?: string | null
          created_at?: string | null
          customer_id?: string | null
          customer_name?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          package_name: string
          package_type?: string | null
          price?: number | null
          provider_id?: string | null
          provider_name: string
          provider_type?: string
          speed?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          billing_cycle?: string | null
          contract_end?: string | null
          contract_start?: string | null
          created_at?: string | null
          customer_id?: string | null
          customer_name?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          package_name?: string
          package_type?: string | null
          price?: number | null
          provider_id?: string | null
          provider_name?: string
          provider_type?: string
          speed?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      partner_engineers: {
        Row: {
          address: string | null
          bio: string | null
          city: string | null
          company_name: string
          company_registration: string | null
          contact_person: string
          country: string | null
          created_at: string
          email: string
          id: string
          notes: string | null
          phone: string
          service_regions: string[]
          skills: string[]
          status: string
          updated_at: string
          user_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bio?: string | null
          city?: string | null
          company_name: string
          company_registration?: string | null
          contact_person: string
          country?: string | null
          created_at?: string
          email: string
          id?: string
          notes?: string | null
          phone: string
          service_regions?: string[]
          skills?: string[]
          status?: string
          updated_at?: string
          user_id: string
          years_experience?: number | null
        }
        Update: {
          address?: string | null
          bio?: string | null
          city?: string | null
          company_name?: string
          company_registration?: string | null
          contact_person?: string
          country?: string | null
          created_at?: string
          email?: string
          id?: string
          notes?: string | null
          phone?: string
          service_regions?: string[]
          skills?: string[]
          status?: string
          updated_at?: string
          user_id?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      portal_activity: {
        Row: {
          action: string
          actor_type: string
          actor_user_id: string | null
          client_id: string | null
          created_at: string
          detail: string | null
          entity_id: string | null
          entity_type: string
          id: string
          project_id: string | null
          site_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_type?: string
          actor_user_id?: string | null
          client_id?: string | null
          created_at?: string
          detail?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          project_id?: string | null
          site_id?: string | null
        }
        Update: {
          action?: string
          actor_type?: string
          actor_user_id?: string | null
          client_id?: string | null
          created_at?: string
          detail?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          project_id?: string | null
          site_id?: string | null
        }
        Relationships: []
      }
      portal_admin_audit: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          id: string
          notes: string | null
          outcome: string
          target_client_user_id: string | null
          target_email: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          outcome: string
          target_client_user_id?: string | null
          target_email?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          outcome?: string
          target_client_user_id?: string | null
          target_email?: string | null
        }
        Relationships: []
      }
      portal_assets: {
        Row: {
          area: string | null
          asset_tag: string | null
          commissioned_on: string | null
          created_at: string
          created_by: string | null
          document_path: string | null
          evidence_path: string | null
          floor_id: string | null
          id: string
          installed_on: string | null
          installer: string | null
          ip_address: string | null
          lifecycle_status: string
          mac_address: string | null
          manufacturer: string | null
          marker_id: string | null
          model: string | null
          notes: string | null
          nvr_channel: number | null
          nvr_label: string | null
          patch_panel: string | null
          patch_panel_port: number | null
          po_reference: string | null
          project_id: string
          purchase_date: string | null
          rack_label: string | null
          serial_number: string | null
          supplier: string | null
          switch_label: string | null
          switch_port: number | null
          test_result: string | null
          tested_on: string | null
          updated_at: string
          warranty_expiry: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          asset_tag?: string | null
          commissioned_on?: string | null
          created_at?: string
          created_by?: string | null
          document_path?: string | null
          evidence_path?: string | null
          floor_id?: string | null
          id?: string
          installed_on?: string | null
          installer?: string | null
          ip_address?: string | null
          lifecycle_status?: string
          mac_address?: string | null
          manufacturer?: string | null
          marker_id?: string | null
          model?: string | null
          notes?: string | null
          nvr_channel?: number | null
          nvr_label?: string | null
          patch_panel?: string | null
          patch_panel_port?: number | null
          po_reference?: string | null
          project_id: string
          purchase_date?: string | null
          rack_label?: string | null
          serial_number?: string | null
          supplier?: string | null
          switch_label?: string | null
          switch_port?: number | null
          test_result?: string | null
          tested_on?: string | null
          updated_at?: string
          warranty_expiry?: string | null
        }
        Update: {
          area?: string | null
          asset_tag?: string | null
          commissioned_on?: string | null
          created_at?: string
          created_by?: string | null
          document_path?: string | null
          evidence_path?: string | null
          floor_id?: string | null
          id?: string
          installed_on?: string | null
          installer?: string | null
          ip_address?: string | null
          lifecycle_status?: string
          mac_address?: string | null
          manufacturer?: string | null
          marker_id?: string | null
          model?: string | null
          notes?: string | null
          nvr_channel?: number | null
          nvr_label?: string | null
          patch_panel?: string | null
          patch_panel_port?: number | null
          po_reference?: string | null
          project_id?: string
          purchase_date?: string | null
          rack_label?: string | null
          serial_number?: string | null
          supplier?: string | null
          switch_label?: string | null
          switch_port?: number | null
          test_result?: string | null
          tested_on?: string | null
          updated_at?: string
          warranty_expiry?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_assets_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_assets_marker_id_fkey"
            columns: ["marker_id"]
            isOneToOne: true
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_assets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_acceptances: {
        Row: {
          accepted_at: string
          boq_id: string
          email: string
          full_name: string
          id: string
          po_reference: string | null
          project_id: string
          revision_hash: string
          revision_label: string | null
          share_link_id: string | null
          status: string
          subtotal: number
          terms_text: string
          terms_version: string
          total: number
          vat: number
          vat_rate: number
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          boq_id: string
          email: string
          full_name: string
          id?: string
          po_reference?: string | null
          project_id: string
          revision_hash: string
          revision_label?: string | null
          share_link_id?: string | null
          status?: string
          subtotal: number
          terms_text: string
          terms_version: string
          total: number
          vat: number
          vat_rate?: number
          viewer_id?: string | null
        }
        Update: {
          accepted_at?: string
          boq_id?: string
          email?: string
          full_name?: string
          id?: string
          po_reference?: string | null
          project_id?: string
          revision_hash?: string
          revision_label?: string | null
          share_link_id?: string | null
          status?: string
          subtotal?: number
          terms_text?: string
          terms_version?: string
          total?: number
          vat?: number
          vat_rate?: number
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_acceptances_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_acceptances_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_acceptances_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_acceptances_viewer_id_fkey"
            columns: ["viewer_id"]
            isOneToOne: false
            referencedRelation: "portal_deck_viewers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_activity: {
        Row: {
          action: string
          actor_type: string
          actor_user_id: string | null
          boq_id: string
          created_at: string
          detail: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_type?: string
          actor_user_id?: string | null
          boq_id: string
          created_at?: string
          detail?: string | null
          id?: string
        }
        Update: {
          action?: string
          actor_type?: string
          actor_user_id?: string | null
          boq_id?: string
          created_at?: string
          detail?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_activity_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_comments: {
        Row: {
          admin_response: string | null
          author_name: string | null
          author_type: string
          author_user_id: string | null
          body: string
          boq_id: string
          created_at: string
          id: string
          item_id: string | null
          responded_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          author_name?: string | null
          author_type?: string
          author_user_id?: string | null
          body: string
          boq_id: string
          created_at?: string
          id?: string
          item_id?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_response?: string | null
          author_name?: string | null
          author_type?: string
          author_user_id?: string | null
          body?: string
          boq_id?: string
          created_at?: string
          id?: string
          item_id?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_comments_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_comments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "portal_boq_items"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_decisions: {
        Row: {
          boq_id: string
          created_at: string
          decided_by_name: string | null
          decided_by_user_id: string | null
          decision: string
          id: string
          message: string | null
        }
        ComputedFields: never
        Insert: {
          boq_id: string
          created_at?: string
          decided_by_name?: string | null
          decided_by_user_id?: string | null
          decision: string
          id?: string
          message?: string | null
        }
        Update: {
          boq_id?: string
          created_at?: string
          decided_by_name?: string | null
          decided_by_user_id?: string | null
          decision?: string
          id?: string
          message?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_decisions_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_item_costs: {
        Row: {
          created_at: string
          id: string
          internal_notes: string | null
          item_id: string
          markup_percent: number
          supplier: string | null
          supplier_unit_cost: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          internal_notes?: string | null
          item_id: string
          markup_percent?: number
          supplier?: string | null
          supplier_unit_cost?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          internal_notes?: string | null
          item_id?: string
          markup_percent?: number
          supplier?: string | null
          supplier_unit_cost?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_item_costs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "portal_boq_items"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_items: {
        Row: {
          boq_id: string
          created_at: string
          customer_unit_rate: number
          description: string
          discipline: string | null
          floor_id: string | null
          id: string
          is_included: boolean
          item_code: string | null
          line_kind: string
          line_total: number | null
          notes: string | null
          product_id: string | null
          qty_commissioned: number
          qty_installed: number
          qty_procured: number
          qty_received: number
          qty_tested: number
          quantity: number
          quantity_source: string
          reference: string | null
          section_id: string
          sort_order: number
          specification: string | null
          unit: string
          updated_at: string
          vat_applicable: boolean
          work_package: string | null
        }
        ComputedFields: never
        Insert: {
          boq_id: string
          created_at?: string
          customer_unit_rate?: number
          description: string
          discipline?: string | null
          floor_id?: string | null
          id?: string
          is_included?: boolean
          item_code?: string | null
          line_kind?: string
          line_total?: never
          notes?: string | null
          product_id?: string | null
          qty_commissioned?: number
          qty_installed?: number
          qty_procured?: number
          qty_received?: number
          qty_tested?: number
          quantity?: number
          quantity_source?: string
          reference?: string | null
          section_id: string
          sort_order?: number
          specification?: string | null
          unit?: string
          updated_at?: string
          vat_applicable?: boolean
          work_package?: string | null
        }
        Update: {
          boq_id?: string
          created_at?: string
          customer_unit_rate?: number
          description?: string
          discipline?: string | null
          floor_id?: string | null
          id?: string
          is_included?: boolean
          item_code?: string | null
          line_kind?: string
          line_total?: never
          notes?: string | null
          product_id?: string | null
          qty_commissioned?: number
          qty_installed?: number
          qty_procured?: number
          qty_received?: number
          qty_tested?: number
          quantity?: number
          quantity_source?: string
          reference?: string | null
          section_id?: string
          sort_order?: number
          specification?: string | null
          unit?: string
          updated_at?: string
          vat_applicable?: boolean
          work_package?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_items_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_items_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "portal_product_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boq_items_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "portal_boq_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boq_sections: {
        Row: {
          boq_id: string
          created_at: string
          description: string | null
          id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          boq_id: string
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          boq_id?: string
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_boq_sections_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_boqs: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          currency: string
          id: string
          notes: string | null
          project_id: string
          published_at: string | null
          published_by: string | null
          revision_label: string
          status: string
          superseded_by: string | null
          title: string
          updated_at: string
          valid_until: string | null
          vat_enabled: boolean
          vat_rate: number
          version_no: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          notes?: string | null
          project_id: string
          published_at?: string | null
          published_by?: string | null
          revision_label?: string
          status?: string
          superseded_by?: string | null
          title: string
          updated_at?: string
          valid_until?: string | null
          vat_enabled?: boolean
          vat_rate?: number
          version_no?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          notes?: string | null
          project_id?: string
          published_at?: string | null
          published_by?: string | null
          revision_label?: string
          status?: string
          superseded_by?: string | null
          title?: string
          updated_at?: string
          valid_until?: string | null
          vat_enabled?: boolean
          vat_rate?: number
          version_no?: number
        }
        Relationships: [
          {
            foreignKeyName: "portal_boqs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_boqs_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_cable_route_history: {
        Row: {
          action: string
          actor_role: string | null
          actor_type: string
          actor_user_id: string | null
          created_at: string
          detail: string | null
          floor_id: string | null
          id: string
          new_waypoints: Json | null
          prev_waypoints: Json | null
          project_id: string | null
          route_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_role?: string | null
          actor_type: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          floor_id?: string | null
          id?: string
          new_waypoints?: Json | null
          prev_waypoints?: Json | null
          project_id?: string | null
          route_id?: string | null
        }
        Update: {
          action?: string
          actor_role?: string | null
          actor_type?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          floor_id?: string | null
          id?: string
          new_waypoints?: Json | null
          prev_waypoints?: Json | null
          project_id?: string | null
          route_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_cable_route_history_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "portal_cable_routes"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_cable_routes: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          cable_type: string
          client_visible: boolean
          created_at: string
          created_by: string | null
          destination_label: string | null
          device_marker_id: string
          estimated_length_m: number | null
          fibre_strands: number | null
          floor_id: string
          id: string
          max_length_m: number
          measured_length_m: number | null
          notes: string | null
          patch_panel: string | null
          patch_panel_port: number | null
          project_id: string
          rack_marker_id: string
          route_kind: string
          route_label: string
          service_type: string
          sfp_detail: string | null
          source_label: string | null
          status: Database["public"]["Enums"]["portal_marker_state"]
          switch_port: number | null
          test_result: string | null
          updated_at: string
          waypoints: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          cable_type?: string
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          destination_label?: string | null
          device_marker_id: string
          estimated_length_m?: number | null
          fibre_strands?: number | null
          floor_id: string
          id?: string
          max_length_m?: number
          measured_length_m?: number | null
          notes?: string | null
          patch_panel?: string | null
          patch_panel_port?: number | null
          project_id: string
          rack_marker_id: string
          route_kind?: string
          route_label: string
          service_type: string
          sfp_detail?: string | null
          source_label?: string | null
          status?: Database["public"]["Enums"]["portal_marker_state"]
          switch_port?: number | null
          test_result?: string | null
          updated_at?: string
          waypoints?: NonNullable<Json>
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          cable_type?: string
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          destination_label?: string | null
          device_marker_id?: string
          estimated_length_m?: number | null
          fibre_strands?: number | null
          floor_id?: string
          id?: string
          max_length_m?: number
          measured_length_m?: number | null
          notes?: string | null
          patch_panel?: string | null
          patch_panel_port?: number | null
          project_id?: string
          rack_marker_id?: string
          route_kind?: string
          route_label?: string
          service_type?: string
          sfp_detail?: string | null
          source_label?: string | null
          status?: Database["public"]["Enums"]["portal_marker_state"]
          switch_port?: number | null
          test_result?: string | null
          updated_at?: string
          waypoints?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "portal_cable_routes_device_marker_id_fkey"
            columns: ["device_marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_cable_routes_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_cable_routes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_cable_routes_rack_marker_id_fkey"
            columns: ["rack_marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_client_note_messages: {
        Row: {
          author_kind: string
          author_name: string
          author_user_id: string | null
          body: string
          created_at: string
          id: string
          project_id: string
          thread_id: string
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_kind: string
          author_name: string
          author_user_id?: string | null
          body: string
          created_at?: string
          id?: string
          project_id: string
          thread_id: string
          viewer_id?: string | null
        }
        Update: {
          author_kind?: string
          author_name?: string
          author_user_id?: string | null
          body?: string
          created_at?: string
          id?: string
          project_id?: string
          thread_id?: string
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_client_note_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_client_note_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "portal_client_note_threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_client_note_messages_viewer_id_fkey"
            columns: ["viewer_id"]
            isOneToOne: false
            referencedRelation: "portal_deck_viewers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_client_note_threads: {
        Row: {
          category: string
          created_at: string
          id: string
          last_message_at: string
          project_id: string
          share_link_id: string | null
          status: string
          subject: string | null
          updated_at: string
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          last_message_at?: string
          project_id: string
          share_link_id?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          viewer_id?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          last_message_at?: string
          project_id?: string
          share_link_id?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_client_note_threads_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_client_note_threads_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_client_note_threads_viewer_id_fkey"
            columns: ["viewer_id"]
            isOneToOne: false
            referencedRelation: "portal_deck_viewers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_client_users: {
        Row: {
          activated_at: string | null
          client_id: string
          created_at: string
          email: string
          full_name: string | null
          id: string
          invited_at: string | null
          portal_role: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          client_id: string
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          invited_at?: string | null
          portal_role?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          activated_at?: string | null
          client_id?: string
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          invited_at?: string | null
          portal_role?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_client_users_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_clients: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          contact_email: string | null
          contact_name: string | null
          created_at: string
          display_name: string
          id: string
          notes: string | null
          parent_reference: string | null
          phone: string | null
          review_status: string
          status: string
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          display_name: string
          id?: string
          notes?: string | null
          parent_reference?: string | null
          phone?: string | null
          review_status?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          display_name?: string
          id?: string
          notes?: string | null
          parent_reference?: string | null
          phone?: string | null
          review_status?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      portal_deck_view_notifications: {
        Row: {
          created_at: string
          delivery_status: string
          error_message: string | null
          id: string
          idempotency_key: string
          project_id: string
          recipient: string
          sent_at: string | null
          share_link_id: string | null
          subject: string | null
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          id?: string
          idempotency_key: string
          project_id: string
          recipient: string
          sent_at?: string | null
          share_link_id?: string | null
          subject?: string | null
          viewer_id?: string | null
        }
        Update: {
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          id?: string
          idempotency_key?: string
          project_id?: string
          recipient?: string
          sent_at?: string | null
          share_link_id?: string | null
          subject?: string | null
          viewer_id?: string | null
        }
        Relationships: []
      }
      portal_deck_viewers: {
        Row: {
          consent_at: string
          created_at: string
          email: string
          first_name: string
          first_viewed_at: string
          id: string
          last_viewed_at: string
          project_id: string
          session_expires_at: string | null
          session_token_hash: string
          share_link_id: string
          surname: string
          user_agent: string | null
          view_count: number
        }
        ComputedFields: never
        Insert: {
          consent_at?: string
          created_at?: string
          email: string
          first_name: string
          first_viewed_at?: string
          id?: string
          last_viewed_at?: string
          project_id: string
          session_expires_at?: string | null
          session_token_hash: string
          share_link_id: string
          surname: string
          user_agent?: string | null
          view_count?: number
        }
        Update: {
          consent_at?: string
          created_at?: string
          email?: string
          first_name?: string
          first_viewed_at?: string
          id?: string
          last_viewed_at?: string
          project_id?: string
          session_expires_at?: string | null
          session_token_hash?: string
          share_link_id?: string
          surname?: string
          user_agent?: string | null
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "portal_deck_viewers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_deck_viewers_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_documents: {
        Row: {
          archived: boolean
          category: string
          client_visible: boolean
          created_at: string
          document_date: string | null
          file_size: number | null
          floor_id: string | null
          id: string
          is_current: boolean
          mime_type: string | null
          notes: string | null
          phase_id: string | null
          project_id: string
          reference: string | null
          storage_path: string | null
          technician_visible: boolean
          title: string
          updated_at: string
          uploaded_by: string | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          category?: string
          client_visible?: boolean
          created_at?: string
          document_date?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          is_current?: boolean
          mime_type?: string | null
          notes?: string | null
          phase_id?: string | null
          project_id: string
          reference?: string | null
          storage_path?: string | null
          technician_visible?: boolean
          title: string
          updated_at?: string
          uploaded_by?: string | null
          version?: string | null
        }
        Update: {
          archived?: boolean
          category?: string
          client_visible?: boolean
          created_at?: string
          document_date?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          is_current?: boolean
          mime_type?: string | null
          notes?: string | null
          phase_id?: string | null
          project_id?: string
          reference?: string | null
          storage_path?: string | null
          technician_visible?: boolean
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_documents_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_documents_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "portal_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_drawing_pins: {
        Row: {
          client_visible: boolean
          created_at: string
          created_by_name: string | null
          floor_id: string | null
          id: string
          issue_id: string | null
          label: string | null
          plan_revision_id: string | null
          project_id: string
          update_id: string | null
          x_norm: number | null
          y_norm: number | null
        }
        ComputedFields: never
        Insert: {
          client_visible?: boolean
          created_at?: string
          created_by_name?: string | null
          floor_id?: string | null
          id?: string
          issue_id?: string | null
          label?: string | null
          plan_revision_id?: string | null
          project_id: string
          update_id?: string | null
          x_norm?: number | null
          y_norm?: number | null
        }
        Update: {
          client_visible?: boolean
          created_at?: string
          created_by_name?: string | null
          floor_id?: string | null
          id?: string
          issue_id?: string | null
          label?: string | null
          plan_revision_id?: string | null
          project_id?: string
          update_id?: string | null
          x_norm?: number | null
          y_norm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_drawing_pins_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_drawing_pins_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "portal_site_issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_drawing_pins_plan_revision_id_fkey"
            columns: ["plan_revision_id"]
            isOneToOne: false
            referencedRelation: "portal_plan_revisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_drawing_pins_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_drawing_pins_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "portal_site_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_field_access: {
        Row: {
          created_at: string
          device_expires_at: string | null
          device_label: string | null
          device_session_hash: string | null
          id: string
          last_seen_at: string | null
          project_id: string
          revoked_at: string | null
          role_label: string
          share_link_id: string
          submission_count: number
          technician_email: string | null
          technician_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_expires_at?: string | null
          device_label?: string | null
          device_session_hash?: string | null
          id?: string
          last_seen_at?: string | null
          project_id: string
          revoked_at?: string | null
          role_label?: string
          share_link_id: string
          submission_count?: number
          technician_email?: string | null
          technician_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          device_expires_at?: string | null
          device_label?: string | null
          device_session_hash?: string | null
          id?: string
          last_seen_at?: string | null
          project_id?: string
          revoked_at?: string | null
          role_label?: string
          share_link_id?: string
          submission_count?: number
          technician_email?: string | null
          technician_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_field_access_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_field_access_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_floor_marker_comments: {
        Row: {
          admin_response: string | null
          author_name: string | null
          author_type: string
          author_user_id: string | null
          body: string
          created_at: string
          floor_id: string
          id: string
          marker_id: string | null
          responded_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          author_name?: string | null
          author_type?: string
          author_user_id?: string | null
          body: string
          created_at?: string
          floor_id: string
          id?: string
          marker_id?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_response?: string | null
          author_name?: string | null
          author_type?: string
          author_user_id?: string | null
          body?: string
          created_at?: string
          floor_id?: string
          id?: string
          marker_id?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_floor_marker_comments_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_floor_marker_comments_marker_id_fkey"
            columns: ["marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_floor_marker_history: {
        Row: {
          action: string
          actor_role: string | null
          actor_type: string
          actor_user_id: string | null
          created_at: string
          detail: string | null
          floor_id: string | null
          id: string
          marker_id: string | null
          new_x_norm: number | null
          new_y_norm: number | null
          prev_x_norm: number | null
          prev_y_norm: number | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_role?: string | null
          actor_type?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          floor_id?: string | null
          id?: string
          marker_id?: string | null
          new_x_norm?: number | null
          new_y_norm?: number | null
          prev_x_norm?: number | null
          prev_y_norm?: number | null
        }
        Update: {
          action?: string
          actor_role?: string | null
          actor_type?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          floor_id?: string | null
          id?: string
          marker_id?: string | null
          new_x_norm?: number | null
          new_y_norm?: number | null
          prev_x_norm?: number | null
          prev_y_norm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_floor_marker_history_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_floor_marker_history_marker_id_fkey"
            columns: ["marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_floor_markers: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          area: string | null
          capacity_u: number | null
          client_visible: boolean
          coverage_radius_m: number | null
          coverage_range: string
          created_at: string
          created_by: string | null
          description: string | null
          design_hold: string | null
          direction_deg: number
          discipline: string | null
          environment: string | null
          equipment: string | null
          evidence_note: string | null
          evidence_path: string | null
          floor_id: string
          fov_deg: number
          id: string
          installed_on: string | null
          is_placed: boolean
          label: string
          lens_model: string | null
          mac_address: string | null
          marker_type: Database["public"]["Enums"]["portal_marker_kind"]
          model: string | null
          mount_type: string | null
          mounting_height_m: number | null
          notes: string | null
          nvr_channel: number | null
          nvr_id: string | null
          poe_class: string | null
          product_id: string | null
          project_id: string
          radio_band: string | null
          serial_number: string | null
          sort_order: number
          ssid: string | null
          status: Database["public"]["Enums"]["portal_marker_state"]
          switch_marker_id: string | null
          switch_port: number | null
          tested_on: string | null
          updated_at: string
          vlan: string | null
          x_norm: number | null
          y_norm: number | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          area?: string | null
          capacity_u?: number | null
          client_visible?: boolean
          coverage_radius_m?: number | null
          coverage_range?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          design_hold?: string | null
          direction_deg?: number
          discipline?: string | null
          environment?: string | null
          equipment?: string | null
          evidence_note?: string | null
          evidence_path?: string | null
          floor_id: string
          fov_deg?: number
          id?: string
          installed_on?: string | null
          is_placed?: boolean
          label: string
          lens_model?: string | null
          mac_address?: string | null
          marker_type?: Database["public"]["Enums"]["portal_marker_kind"]
          model?: string | null
          mount_type?: string | null
          mounting_height_m?: number | null
          notes?: string | null
          nvr_channel?: number | null
          nvr_id?: string | null
          poe_class?: string | null
          product_id?: string | null
          project_id: string
          radio_band?: string | null
          serial_number?: string | null
          sort_order?: number
          ssid?: string | null
          status?: Database["public"]["Enums"]["portal_marker_state"]
          switch_marker_id?: string | null
          switch_port?: number | null
          tested_on?: string | null
          updated_at?: string
          vlan?: string | null
          x_norm?: number | null
          y_norm?: number | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          area?: string | null
          capacity_u?: number | null
          client_visible?: boolean
          coverage_radius_m?: number | null
          coverage_range?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          design_hold?: string | null
          direction_deg?: number
          discipline?: string | null
          environment?: string | null
          equipment?: string | null
          evidence_note?: string | null
          evidence_path?: string | null
          floor_id?: string
          fov_deg?: number
          id?: string
          installed_on?: string | null
          is_placed?: boolean
          label?: string
          lens_model?: string | null
          mac_address?: string | null
          marker_type?: Database["public"]["Enums"]["portal_marker_kind"]
          model?: string | null
          mount_type?: string | null
          mounting_height_m?: number | null
          notes?: string | null
          nvr_channel?: number | null
          nvr_id?: string | null
          poe_class?: string | null
          product_id?: string | null
          project_id?: string
          radio_band?: string | null
          serial_number?: string | null
          sort_order?: number
          ssid?: string | null
          status?: Database["public"]["Enums"]["portal_marker_state"]
          switch_marker_id?: string | null
          switch_port?: number | null
          tested_on?: string | null
          updated_at?: string
          vlan?: string | null
          x_norm?: number | null
          y_norm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_floor_markers_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_floor_markers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "portal_product_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_floor_markers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_floor_progress: {
        Row: {
          admin_override: boolean
          created_at: string
          floor_id: string
          id: string
          note: string | null
          progress_pct: number
          project_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_override?: boolean
          created_at?: string
          floor_id: string
          id?: string
          note?: string | null
          progress_pct?: number
          project_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_override?: boolean
          created_at?: string
          floor_id?: string
          id?: string
          note?: string | null
          progress_pct?: number
          project_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_floor_progress_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_floor_progress_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_floors: {
        Row: {
          client_visible: boolean
          created_at: string
          display_name: string
          floor_use: string
          id: string
          level_number: number
          notes: string | null
          plan_image_path: string | null
          plan_type: string
          project_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_visible?: boolean
          created_at?: string
          display_name: string
          floor_use?: string
          id?: string
          level_number: number
          notes?: string | null
          plan_image_path?: string | null
          plan_type?: string
          project_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          client_visible?: boolean
          created_at?: string
          display_name?: string
          floor_use?: string
          id?: string
          level_number?: number
          notes?: string | null
          plan_image_path?: string | null
          plan_type?: string
          project_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_floors_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_login_notifications: {
        Row: {
          client_id: string | null
          client_name: string | null
          client_user_id: string | null
          created_at: string
          delivery_status: string
          error_message: string | null
          event_kind: string
          full_name: string | null
          id: string
          project_summary: string | null
          recipient_email: string | null
          signed_in_at: string
          site_summary: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          client_name?: string | null
          client_user_id?: string | null
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          event_kind?: string
          full_name?: string | null
          id?: string
          project_summary?: string | null
          recipient_email?: string | null
          signed_in_at?: string
          site_summary?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          client_id?: string | null
          client_name?: string | null
          client_user_id?: string | null
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          event_kind?: string
          full_name?: string | null
          id?: string
          project_summary?: string | null
          recipient_email?: string | null
          signed_in_at?: string
          site_summary?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_login_notifications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_login_notifications_client_user_id_fkey"
            columns: ["client_user_id"]
            isOneToOne: false
            referencedRelation: "portal_client_users"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_milestones: {
        Row: {
          created_at: string
          detail: string | null
          due_date: string | null
          id: string
          phase_id: string | null
          project_id: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          due_date?: string | null
          id?: string
          phase_id?: string | null
          project_id: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          due_date?: string | null
          id?: string
          phase_id?: string | null
          project_id?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_milestones_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "portal_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_notification_settings: {
        Row: {
          client_emails_enabled: boolean
          created_at: string
          id: string
          login_notify_enabled: boolean
          recipient_email: string
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          client_emails_enabled?: boolean
          created_at?: string
          id?: string
          login_notify_enabled?: boolean
          recipient_email?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          client_emails_enabled?: boolean
          created_at?: string
          id?: string
          login_notify_enabled?: boolean
          recipient_email?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      portal_nvrs: {
        Row: {
          channel_count: number
          channel_from: number | null
          channel_to: number | null
          client_visible: boolean
          created_at: string
          id: string
          label: string
          manufacturer: string
          model: string | null
          notes: string | null
          project_id: string
          rack_marker_id: string | null
          sort_order: number
          status: Database["public"]["Enums"]["portal_marker_state"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_count?: number
          channel_from?: number | null
          channel_to?: number | null
          client_visible?: boolean
          created_at?: string
          id?: string
          label: string
          manufacturer?: string
          model?: string | null
          notes?: string | null
          project_id: string
          rack_marker_id?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["portal_marker_state"]
          updated_at?: string
        }
        Update: {
          channel_count?: number
          channel_from?: number | null
          channel_to?: number | null
          client_visible?: boolean
          created_at?: string
          id?: string
          label?: string
          manufacturer?: string
          model?: string | null
          notes?: string | null
          project_id?: string
          rack_marker_id?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["portal_marker_state"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_nvrs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_nvrs_rack_marker_id_fkey"
            columns: ["rack_marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_option_preferences: {
        Row: {
          email: string | null
          full_name: string | null
          id: string
          note: string | null
          option_id: string
          project_id: string
          selected_at: string
          share_link_id: string | null
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          full_name?: string | null
          id?: string
          note?: string | null
          option_id: string
          project_id: string
          selected_at?: string
          share_link_id?: string | null
          viewer_id?: string | null
        }
        Update: {
          email?: string | null
          full_name?: string | null
          id?: string
          note?: string | null
          option_id?: string
          project_id?: string
          selected_at?: string
          share_link_id?: string | null
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_option_preferences_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "portal_solution_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_option_preferences_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_option_preferences_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_option_preferences_viewer_id_fkey"
            columns: ["viewer_id"]
            isOneToOne: false
            referencedRelation: "portal_deck_viewers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_phases: {
        Row: {
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          name: string
          project_id: string
          sort_order: number
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name: string
          project_id: string
          sort_order?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name?: string
          project_id?: string
          sort_order?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_phases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_photos: {
        Row: {
          caption: string | null
          created_at: string
          file_size: number | null
          id: string
          mime_type: string | null
          phase_id: string | null
          project_id: string
          storage_path: string
          taken_at: string | null
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          phase_id?: string | null
          project_id: string
          storage_path: string
          taken_at?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          phase_id?: string | null
          project_id?: string
          storage_path?: string
          taken_at?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_photos_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "portal_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_photos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_plan_revisions: {
        Row: {
          approval_status: string | null
          archived_at: string | null
          checksum: string | null
          client_visible: boolean
          created_at: string
          drawing_number: string | null
          drawing_scale: string | null
          drawing_title: string | null
          file_size: number | null
          floor_id: string | null
          id: string
          image_path: string | null
          is_current: boolean
          issue_date: string | null
          mime_type: string | null
          notes: string | null
          original_filename: string | null
          page_count: number
          page_number: number
          project_id: string
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          revision_label: string
          rotation_deg: number
          source_path: string | null
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: string | null
          archived_at?: string | null
          checksum?: string | null
          client_visible?: boolean
          created_at?: string
          drawing_number?: string | null
          drawing_scale?: string | null
          drawing_title?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          image_path?: string | null
          is_current?: boolean
          issue_date?: string | null
          mime_type?: string | null
          notes?: string | null
          original_filename?: string | null
          page_count?: number
          page_number?: number
          project_id: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          revision_label: string
          rotation_deg?: number
          source_path?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          approval_status?: string | null
          archived_at?: string | null
          checksum?: string | null
          client_visible?: boolean
          created_at?: string
          drawing_number?: string | null
          drawing_scale?: string | null
          drawing_title?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          image_path?: string | null
          is_current?: boolean
          issue_date?: string | null
          mime_type?: string | null
          notes?: string | null
          original_filename?: string | null
          page_count?: number
          page_number?: number
          project_id?: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          revision_label?: string
          rotation_deg?: number
          source_path?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_plan_revisions_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_plan_revisions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_pm_assignments: {
        Row: {
          can_view_commercial: boolean
          created_at: string
          created_by: string | null
          id: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_view_commercial?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          project_id: string
          user_id: string
        }
        Update: {
          can_view_commercial?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_pm_assignments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_product_catalog: {
        Row: {
          archived_at: string | null
          category: string | null
          created_at: string
          created_by: string | null
          customer_unit_rate: number
          datasheet_path: string | null
          default_coverage_radius_m: number | null
          default_coverage_range: string | null
          default_fov_deg: number | null
          default_marker_type:
            | Database["public"]["Enums"]["portal_marker_kind"]
            | null
          default_markup_pct: number | null
          description: string | null
          discipline: string
          id: string
          image_path: string | null
          is_active: boolean
          manufacturer: string | null
          model: string | null
          name: string
          notes: string | null
          sku: string | null
          specification: string | null
          supplier_name: string | null
          supplier_unit_cost: number | null
          unit: string
          updated_at: string
          vat_applicable: boolean
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          customer_unit_rate?: number
          datasheet_path?: string | null
          default_coverage_radius_m?: number | null
          default_coverage_range?: string | null
          default_fov_deg?: number | null
          default_marker_type?:
            | Database["public"]["Enums"]["portal_marker_kind"]
            | null
          default_markup_pct?: number | null
          description?: string | null
          discipline: string
          id?: string
          image_path?: string | null
          is_active?: boolean
          manufacturer?: string | null
          model?: string | null
          name: string
          notes?: string | null
          sku?: string | null
          specification?: string | null
          supplier_name?: string | null
          supplier_unit_cost?: number | null
          unit?: string
          updated_at?: string
          vat_applicable?: boolean
        }
        Update: {
          archived_at?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          customer_unit_rate?: number
          datasheet_path?: string | null
          default_coverage_radius_m?: number | null
          default_coverage_range?: string | null
          default_fov_deg?: number | null
          default_marker_type?:
            | Database["public"]["Enums"]["portal_marker_kind"]
            | null
          default_markup_pct?: number | null
          description?: string | null
          discipline?: string
          id?: string
          image_path?: string | null
          is_active?: boolean
          manufacturer?: string | null
          model?: string | null
          name?: string
          notes?: string | null
          sku?: string | null
          specification?: string | null
          supplier_name?: string | null
          supplier_unit_cost?: number | null
          unit?: string
          updated_at?: string
          vat_applicable?: boolean
        }
        Relationships: []
      }
      portal_project_assignments: {
        Row: {
          client_user_id: string
          created_at: string
          id: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          client_user_id: string
          created_at?: string
          id?: string
          project_id: string
        }
        Update: {
          client_user_id?: string
          created_at?: string
          id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_project_assignments_client_user_id_fkey"
            columns: ["client_user_id"]
            isOneToOne: false
            referencedRelation: "portal_client_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_project_assignments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_project_delivery_settings: {
        Row: {
          assumptions: string | null
          benefits_narrative: string | null
          cctv_average_bitrate_kbps: number | null
          cctv_codec: string | null
          cctv_duty_cycle: number | null
          cctv_recording_mode: string | null
          created_at: string
          delivery_objectives: string | null
          duration_weeks: number | null
          exclusions: string | null
          executive_summary: string | null
          hdd_raw_tb: number | null
          hdd_usable_factor: number | null
          id: string
          lead_engineer_count: number | null
          lead_engineer_role: string | null
          methodology: string | null
          power_backup_hours: number | null
          power_backup_qualification: string | null
          project_id: string
          stages: NonNullable<Json>
          team_size: number | null
          temp_cctv_enabled: boolean
          temp_cctv_notes: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          assumptions?: string | null
          benefits_narrative?: string | null
          cctv_average_bitrate_kbps?: number | null
          cctv_codec?: string | null
          cctv_duty_cycle?: number | null
          cctv_recording_mode?: string | null
          created_at?: string
          delivery_objectives?: string | null
          duration_weeks?: number | null
          exclusions?: string | null
          executive_summary?: string | null
          hdd_raw_tb?: number | null
          hdd_usable_factor?: number | null
          id?: string
          lead_engineer_count?: number | null
          lead_engineer_role?: string | null
          methodology?: string | null
          power_backup_hours?: number | null
          power_backup_qualification?: string | null
          project_id: string
          stages?: NonNullable<Json>
          team_size?: number | null
          temp_cctv_enabled?: boolean
          temp_cctv_notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assumptions?: string | null
          benefits_narrative?: string | null
          cctv_average_bitrate_kbps?: number | null
          cctv_codec?: string | null
          cctv_duty_cycle?: number | null
          cctv_recording_mode?: string | null
          created_at?: string
          delivery_objectives?: string | null
          duration_weeks?: number | null
          exclusions?: string | null
          executive_summary?: string | null
          hdd_raw_tb?: number | null
          hdd_usable_factor?: number | null
          id?: string
          lead_engineer_count?: number | null
          lead_engineer_role?: string | null
          methodology?: string | null
          power_backup_hours?: number | null
          power_backup_qualification?: string | null
          project_id?: string
          stages?: NonNullable<Json>
          team_size?: number | null
          temp_cctv_enabled?: boolean
          temp_cctv_notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_project_delivery_settings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_project_next_steps: {
        Row: {
          category: string
          client_visible: boolean
          completed_at: string | null
          created_at: string
          detail: string | null
          due_date: string | null
          id: string
          project_id: string
          sort_order: number
          status: string
          technician_visible: boolean
          title: string
          updated_at: string
          updated_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          client_visible?: boolean
          completed_at?: string | null
          created_at?: string
          detail?: string | null
          due_date?: string | null
          id?: string
          project_id: string
          sort_order?: number
          status?: string
          technician_visible?: boolean
          title: string
          updated_at?: string
          updated_by_name?: string | null
        }
        Update: {
          category?: string
          client_visible?: boolean
          completed_at?: string | null
          created_at?: string
          detail?: string | null
          due_date?: string | null
          id?: string
          project_id?: string
          sort_order?: number
          status?: string
          technician_visible?: boolean
          title?: string
          updated_at?: string
          updated_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_project_next_steps_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_project_packs: {
        Row: {
          client_visible: boolean
          id: string
          issued_at: string
          issued_by: string | null
          lifecycle_stage: string | null
          pack_kind: string
          pack_number: string
          project_id: string
          revision_no: number
          snapshot: NonNullable<Json>
          title: string
        }
        ComputedFields: never
        Insert: {
          client_visible?: boolean
          id?: string
          issued_at?: string
          issued_by?: string | null
          lifecycle_stage?: string | null
          pack_kind?: string
          pack_number: string
          project_id: string
          revision_no?: number
          snapshot: NonNullable<Json>
          title: string
        }
        Update: {
          client_visible?: boolean
          id?: string
          issued_at?: string
          issued_by?: string | null
          lifecycle_stage?: string | null
          pack_kind?: string
          pack_number?: string
          project_id?: string
          revision_no?: number
          snapshot?: NonNullable<Json>
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_project_packs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_project_stage_history: {
        Row: {
          changed_by: string | null
          created_at: string
          from_stage: string | null
          id: string
          note: string | null
          project_id: string
          to_stage: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          from_stage?: string | null
          id?: string
          note?: string | null
          project_id: string
          to_stage: string
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          from_stage?: string | null
          id?: string
          note?: string | null
          project_id?: string
          to_stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_project_stage_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_projects: {
        Row: {
          address: string | null
          building_details: Json | null
          client_id: string
          consultant: string | null
          created_at: string
          deliverables: string | null
          description: string | null
          design_boq_id: string | null
          design_concept: string | null
          id: string
          lifecycle_note: string | null
          lifecycle_stage: string | null
          objectives: string | null
          planning_narrative: string | null
          project_approach: string | null
          reference: string | null
          risks_notes: string | null
          scope_of_work: string | null
          site_context: string | null
          site_id: string | null
          stakeholders: string | null
          start_date: string | null
          status: string
          target_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          building_details?: Json | null
          client_id: string
          consultant?: string | null
          created_at?: string
          deliverables?: string | null
          description?: string | null
          design_boq_id?: string | null
          design_concept?: string | null
          id?: string
          lifecycle_note?: string | null
          lifecycle_stage?: string | null
          objectives?: string | null
          planning_narrative?: string | null
          project_approach?: string | null
          reference?: string | null
          risks_notes?: string | null
          scope_of_work?: string | null
          site_context?: string | null
          site_id?: string | null
          stakeholders?: string | null
          start_date?: string | null
          status?: string
          target_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          building_details?: Json | null
          client_id?: string
          consultant?: string | null
          created_at?: string
          deliverables?: string | null
          description?: string | null
          design_boq_id?: string | null
          design_concept?: string | null
          id?: string
          lifecycle_note?: string | null
          lifecycle_stage?: string | null
          objectives?: string | null
          planning_narrative?: string | null
          project_approach?: string | null
          reference?: string | null
          risks_notes?: string | null
          scope_of_work?: string | null
          site_context?: string | null
          site_id?: string | null
          stakeholders?: string | null
          start_date?: string | null
          status?: string
          target_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_projects_design_boq_id_fkey"
            columns: ["design_boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_projects_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "portal_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_proposals: {
        Row: {
          accepted_at: string | null
          assumptions: string | null
          boq_id: string | null
          created_at: string
          created_by: string | null
          deliverables: string | null
          exclusions: string | null
          executive_summary: string | null
          id: string
          issued_at: string | null
          methodology: string | null
          objectives: string | null
          payment_terms: string | null
          planned_completion_date: string | null
          planned_start_date: string | null
          prepared_by_email: string | null
          prepared_by_name: string | null
          project_id: string
          project_understanding: string | null
          proposal_number: string
          revision_label: string
          scope_of_work: string | null
          snapshot: Json | null
          status: string
          title: string
          updated_at: string
          validity_days: number
          warranty_terms: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          assumptions?: string | null
          boq_id?: string | null
          created_at?: string
          created_by?: string | null
          deliverables?: string | null
          exclusions?: string | null
          executive_summary?: string | null
          id?: string
          issued_at?: string | null
          methodology?: string | null
          objectives?: string | null
          payment_terms?: string | null
          planned_completion_date?: string | null
          planned_start_date?: string | null
          prepared_by_email?: string | null
          prepared_by_name?: string | null
          project_id: string
          project_understanding?: string | null
          proposal_number: string
          revision_label?: string
          scope_of_work?: string | null
          snapshot?: Json | null
          status?: string
          title?: string
          updated_at?: string
          validity_days?: number
          warranty_terms?: string | null
        }
        Update: {
          accepted_at?: string | null
          assumptions?: string | null
          boq_id?: string | null
          created_at?: string
          created_by?: string | null
          deliverables?: string | null
          exclusions?: string | null
          executive_summary?: string | null
          id?: string
          issued_at?: string | null
          methodology?: string | null
          objectives?: string | null
          payment_terms?: string | null
          planned_completion_date?: string | null
          planned_start_date?: string | null
          prepared_by_email?: string | null
          prepared_by_name?: string | null
          project_id?: string
          project_understanding?: string | null
          proposal_number?: string
          revision_label?: string
          scope_of_work?: string | null
          snapshot?: Json | null
          status?: string
          title?: string
          updated_at?: string
          validity_days?: number
          warranty_terms?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_proposals_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_proposals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_queries: {
        Row: {
          admin_response: string | null
          client_user_id: string | null
          created_at: string
          id: string
          message: string
          project_id: string
          responded_at: string | null
          status: string
          subject: string
          submitted_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          client_user_id?: string | null
          created_at?: string
          id?: string
          message: string
          project_id: string
          responded_at?: string | null
          status?: string
          subject: string
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          admin_response?: string | null
          client_user_id?: string | null
          created_at?: string
          id?: string
          message?: string
          project_id?: string
          responded_at?: string | null
          status?: string
          subject?: string
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_queries_client_user_id_fkey"
            columns: ["client_user_id"]
            isOneToOne: false
            referencedRelation: "portal_client_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_queries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_rack_equipment: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          client_visible: boolean
          copper_ports: number | null
          created_at: string
          created_by: string | null
          description: string | null
          equipment_name: string | null
          equipment_type: string
          floor_id: string | null
          id: string
          layer3_capable: boolean
          mac_address: string | null
          manufacturer: string
          model: string
          network_layer: string | null
          notes: string | null
          poe_capable: boolean
          port_count: number | null
          port_type: string | null
          product_url: string | null
          project_id: string
          quantity: number
          rack_marker_id: string
          rack_position: number | null
          rack_units: number
          role: string | null
          serial_number: string | null
          sfp_plus_ports: number | null
          sfp_ports: number | null
          sort_order: number
          status: Database["public"]["Enums"]["portal_marker_state"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          client_visible?: boolean
          copper_ports?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_name?: string | null
          equipment_type?: string
          floor_id?: string | null
          id?: string
          layer3_capable?: boolean
          mac_address?: string | null
          manufacturer: string
          model: string
          network_layer?: string | null
          notes?: string | null
          poe_capable?: boolean
          port_count?: number | null
          port_type?: string | null
          product_url?: string | null
          project_id: string
          quantity?: number
          rack_marker_id: string
          rack_position?: number | null
          rack_units?: number
          role?: string | null
          serial_number?: string | null
          sfp_plus_ports?: number | null
          sfp_ports?: number | null
          sort_order?: number
          status?: Database["public"]["Enums"]["portal_marker_state"]
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          client_visible?: boolean
          copper_ports?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_name?: string | null
          equipment_type?: string
          floor_id?: string | null
          id?: string
          layer3_capable?: boolean
          mac_address?: string | null
          manufacturer?: string
          model?: string
          network_layer?: string | null
          notes?: string | null
          poe_capable?: boolean
          port_count?: number | null
          port_type?: string | null
          product_url?: string | null
          project_id?: string
          quantity?: number
          rack_marker_id?: string
          rack_position?: number | null
          rack_units?: number
          role?: string | null
          serial_number?: string | null
          sfp_plus_ports?: number | null
          sfp_ports?: number | null
          sort_order?: number
          status?: Database["public"]["Enums"]["portal_marker_state"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_rack_equipment_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_rack_equipment_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_rack_equipment_rack_marker_id_fkey"
            columns: ["rack_marker_id"]
            isOneToOne: false
            referencedRelation: "portal_floor_markers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_rack_equipment_history: {
        Row: {
          action: string
          actor_type: string
          actor_user_id: string | null
          created_at: string
          detail: string | null
          equipment_id: string
          id: string
          new_values: Json | null
          prev_values: Json | null
          project_id: string
          rack_marker_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_type?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          equipment_id: string
          id?: string
          new_values?: Json | null
          prev_values?: Json | null
          project_id: string
          rack_marker_id?: string | null
        }
        Update: {
          action?: string
          actor_type?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: string | null
          equipment_id?: string
          id?: string
          new_values?: Json | null
          prev_values?: Json | null
          project_id?: string
          rack_marker_id?: string | null
        }
        Relationships: []
      }
      portal_registrations: {
        Row: {
          client_id: string | null
          collaborators: string[]
          contact_email: string
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          notes: string | null
          organisation_name: string
          page_labels: string[]
          parent_reference: string | null
          plan_paths: string[]
          reviewed_at: string | null
          reviewed_by: string | null
          services: string[]
          site_address: string | null
          site_city: string | null
          site_name: string | null
          site_postal_code: string | null
          site_province: string | null
          status: string
          submitted_by: string | null
          updated_at: string
          venue_type: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          collaborators?: string[]
          contact_email: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          organisation_name: string
          page_labels?: string[]
          parent_reference?: string | null
          plan_paths?: string[]
          reviewed_at?: string | null
          reviewed_by?: string | null
          services?: string[]
          site_address?: string | null
          site_city?: string | null
          site_name?: string | null
          site_postal_code?: string | null
          site_province?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
          venue_type?: string | null
        }
        Update: {
          client_id?: string | null
          collaborators?: string[]
          contact_email?: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          organisation_name?: string
          page_labels?: string[]
          parent_reference?: string | null
          plan_paths?: string[]
          reviewed_at?: string | null
          reviewed_by?: string | null
          services?: string[]
          site_address?: string | null
          site_city?: string | null
          site_name?: string | null
          site_postal_code?: string | null
          site_province?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
          venue_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_registrations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_scope_changes: {
        Row: {
          area_label: string | null
          baseline_category: string | null
          client_visible: boolean
          created_at: string
          created_by: string | null
          description: string | null
          floor_id: string | null
          id: string
          internal_notes: string | null
          issue_id: string | null
          project_id: string
          raised_by_name: string | null
          source: string
          status: string
          title: string
          trigger_reason: string | null
          update_id: string | null
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          area_label?: string | null
          baseline_category?: string | null
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          floor_id?: string | null
          id?: string
          internal_notes?: string | null
          issue_id?: string | null
          project_id: string
          raised_by_name?: string | null
          source?: string
          status?: string
          title: string
          trigger_reason?: string | null
          update_id?: string | null
          updated_at?: string
          work_date: string
        }
        Update: {
          area_label?: string | null
          baseline_category?: string | null
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          floor_id?: string | null
          id?: string
          internal_notes?: string | null
          issue_id?: string | null
          project_id?: string
          raised_by_name?: string | null
          source?: string
          status?: string
          title?: string
          trigger_reason?: string | null
          update_id?: string | null
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_scope_changes_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_scope_changes_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "portal_site_issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_scope_changes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_scope_changes_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "portal_site_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_share_acceptances: {
        Row: {
          accepted_at: string
          accepted_by_user_id: string | null
          client_id: string | null
          id: string
          note: string | null
          project_id: string
          resource_id: string | null
          resource_type: string
          revision_label: string | null
          share_link_id: string
          snapshot_hash: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          accepted_by_user_id?: string | null
          client_id?: string | null
          id?: string
          note?: string | null
          project_id: string
          resource_id?: string | null
          resource_type: string
          revision_label?: string | null
          share_link_id: string
          snapshot_hash: string
        }
        Update: {
          accepted_at?: string
          accepted_by_user_id?: string | null
          client_id?: string | null
          id?: string
          note?: string | null
          project_id?: string
          resource_id?: string | null
          resource_type?: string
          revision_label?: string | null
          share_link_id?: string
          snapshot_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_share_acceptances_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_share_acceptances_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: true
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_share_access_log: {
        Row: {
          accessed_at: string
          action: string
          detail: string | null
          id: string
          ip_hash: string | null
          outcome: string
          rate_key: string | null
          share_link_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          action?: string
          detail?: string | null
          id?: string
          ip_hash?: string | null
          outcome?: string
          rate_key?: string | null
          share_link_id?: string | null
          user_agent?: string | null
        }
        Update: {
          accessed_at?: string
          action?: string
          detail?: string | null
          id?: string
          ip_hash?: string | null
          outcome?: string
          rate_key?: string | null
          share_link_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_share_access_log_share_link_id_fkey"
            columns: ["share_link_id"]
            isOneToOne: false
            referencedRelation: "portal_share_links"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_share_links: {
        Row: {
          access_count: number
          approval_allowed: boolean
          assignee_label: string | null
          client_id: string | null
          comments_allowed: boolean
          created_at: string
          created_by: string | null
          download_allowed: boolean
          expires_at: string
          first_accessed_at: string | null
          id: string
          last_accessed_at: string | null
          link_role: string
          live_project_view: boolean
          permission_scope: string
          project_id: string
          recipient_email: string | null
          recipient_label: string | null
          require_client_login: boolean
          resource_id: string | null
          resource_type: string
          revision_label: string | null
          revoked_at: string | null
          snapshot: NonNullable<Json>
          title: string
          token_cipher: string | null
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_count?: number
          approval_allowed?: boolean
          assignee_label?: string | null
          client_id?: string | null
          comments_allowed?: boolean
          created_at?: string
          created_by?: string | null
          download_allowed?: boolean
          expires_at?: string
          first_accessed_at?: string | null
          id?: string
          last_accessed_at?: string | null
          link_role?: string
          live_project_view?: boolean
          permission_scope?: string
          project_id: string
          recipient_email?: string | null
          recipient_label?: string | null
          require_client_login?: boolean
          resource_id?: string | null
          resource_type: string
          revision_label?: string | null
          revoked_at?: string | null
          snapshot?: NonNullable<Json>
          title: string
          token_cipher?: string | null
          token_hash: string
          updated_at?: string
        }
        Update: {
          access_count?: number
          approval_allowed?: boolean
          assignee_label?: string | null
          client_id?: string | null
          comments_allowed?: boolean
          created_at?: string
          created_by?: string | null
          download_allowed?: boolean
          expires_at?: string
          first_accessed_at?: string | null
          id?: string
          last_accessed_at?: string | null
          link_role?: string
          live_project_view?: boolean
          permission_scope?: string
          project_id?: string
          recipient_email?: string | null
          recipient_label?: string | null
          require_client_login?: boolean
          resource_id?: string | null
          resource_type?: string
          revision_label?: string | null
          revoked_at?: string | null
          snapshot?: NonNullable<Json>
          title?: string
          token_cipher?: string | null
          token_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_share_links_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_share_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_site_images: {
        Row: {
          area: string | null
          caption: string | null
          captured_on: string | null
          category: string
          client_visible: boolean
          created_at: string
          id: string
          original_filename: string
          project_id: string
          sort_order: number
          source: string
          storage_path: string
          title: string
          updated_at: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          caption?: string | null
          captured_on?: string | null
          category?: string
          client_visible?: boolean
          created_at?: string
          id?: string
          original_filename: string
          project_id: string
          sort_order?: number
          source?: string
          storage_path: string
          title: string
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          area?: string | null
          caption?: string | null
          captured_on?: string | null
          category?: string
          client_visible?: boolean
          created_at?: string
          id?: string
          original_filename?: string
          project_id?: string
          sort_order?: number
          source?: string
          storage_path?: string
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_site_images_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_site_issues: {
        Row: {
          client_visible: boolean
          created_at: string
          description: string | null
          field_access_id: string | null
          floor_id: string | null
          id: string
          internal_only: boolean
          location_note: string | null
          opened_at: string
          project_id: string
          reported_by_name: string | null
          resolution_note: string | null
          resolved_at: string | null
          severity: string
          status: string
          title: string
          update_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_visible?: boolean
          created_at?: string
          description?: string | null
          field_access_id?: string | null
          floor_id?: string | null
          id?: string
          internal_only?: boolean
          location_note?: string | null
          opened_at?: string
          project_id: string
          reported_by_name?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          title: string
          update_id?: string | null
          updated_at?: string
        }
        Update: {
          client_visible?: boolean
          created_at?: string
          description?: string | null
          field_access_id?: string | null
          floor_id?: string | null
          id?: string
          internal_only?: boolean
          location_note?: string | null
          opened_at?: string
          project_id?: string
          reported_by_name?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          title?: string
          update_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_site_issues_access_fk"
            columns: ["field_access_id"]
            isOneToOne: false
            referencedRelation: "portal_field_access"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_issues_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_issues_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_issues_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "portal_site_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_site_update_photos: {
        Row: {
          caption: string | null
          category: string
          client_visible: boolean
          created_at: string
          exif_captured_at: string | null
          file_size: number | null
          floor_id: string | null
          id: string
          issue_id: string | null
          mime_type: string | null
          original_file_size: number | null
          original_filename: string | null
          original_storage_path: string | null
          project_id: string
          scope_change_id: string | null
          sort_order: number
          storage_path: string
          taken_at: string
          timestamp_confirmed: boolean
          title: string | null
          update_id: string | null
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          category?: string
          client_visible?: boolean
          created_at?: string
          exif_captured_at?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          issue_id?: string | null
          mime_type?: string | null
          original_file_size?: number | null
          original_filename?: string | null
          original_storage_path?: string | null
          project_id: string
          scope_change_id?: string | null
          sort_order?: number
          storage_path: string
          taken_at?: string
          timestamp_confirmed?: boolean
          title?: string | null
          update_id?: string | null
          uploaded_at?: string
        }
        Update: {
          caption?: string | null
          category?: string
          client_visible?: boolean
          created_at?: string
          exif_captured_at?: string | null
          file_size?: number | null
          floor_id?: string | null
          id?: string
          issue_id?: string | null
          mime_type?: string | null
          original_file_size?: number | null
          original_filename?: string | null
          original_storage_path?: string | null
          project_id?: string
          scope_change_id?: string | null
          sort_order?: number
          storage_path?: string
          taken_at?: string
          timestamp_confirmed?: boolean
          title?: string | null
          update_id?: string | null
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_site_update_photos_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_update_photos_issue_fk"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "portal_site_issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_update_photos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_update_photos_scope_change_id_fkey"
            columns: ["scope_change_id"]
            isOneToOne: false
            referencedRelation: "portal_scope_changes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_update_photos_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "portal_site_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_site_updates: {
        Row: {
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          area_label: string | null
          backdated: boolean
          baseline_category: string | null
          blockers: string | null
          category: string | null
          client_visible: boolean
          created_at: string
          field_access_id: string | null
          floor_id: string | null
          id: string
          internal_notes: string | null
          locked_at: string | null
          materials_required: string | null
          next_shift_plan: string | null
          notes: string | null
          photo_evidence_override_at: string | null
          photo_evidence_override_by: string | null
          photo_evidence_override_reason: string | null
          photo_evidence_required: boolean
          photos_outstanding: boolean
          progress_pct: number
          project_id: string
          published_at: string | null
          shift_date: string
          source: string
          submitted_at: string
          submitted_by_name: string
          submitted_by_user: string | null
          team_onsite: string | null
          updated_at: string
          work_completed: string | null
          work_outstanding: string | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          area_label?: string | null
          backdated?: boolean
          baseline_category?: string | null
          blockers?: string | null
          category?: string | null
          client_visible?: boolean
          created_at?: string
          field_access_id?: string | null
          floor_id?: string | null
          id?: string
          internal_notes?: string | null
          locked_at?: string | null
          materials_required?: string | null
          next_shift_plan?: string | null
          notes?: string | null
          photo_evidence_override_at?: string | null
          photo_evidence_override_by?: string | null
          photo_evidence_override_reason?: string | null
          photo_evidence_required?: boolean
          photos_outstanding?: boolean
          progress_pct?: number
          project_id: string
          published_at?: string | null
          shift_date?: string
          source?: string
          submitted_at?: string
          submitted_by_name: string
          submitted_by_user?: string | null
          team_onsite?: string | null
          updated_at?: string
          work_completed?: string | null
          work_outstanding?: string | null
        }
        Update: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          area_label?: string | null
          backdated?: boolean
          baseline_category?: string | null
          blockers?: string | null
          category?: string | null
          client_visible?: boolean
          created_at?: string
          field_access_id?: string | null
          floor_id?: string | null
          id?: string
          internal_notes?: string | null
          locked_at?: string | null
          materials_required?: string | null
          next_shift_plan?: string | null
          notes?: string | null
          photo_evidence_override_at?: string | null
          photo_evidence_override_by?: string | null
          photo_evidence_override_reason?: string | null
          photo_evidence_required?: boolean
          photos_outstanding?: boolean
          progress_pct?: number
          project_id?: string
          published_at?: string | null
          shift_date?: string
          source?: string
          submitted_at?: string
          submitted_by_name?: string
          submitted_by_user?: string | null
          team_onsite?: string | null
          updated_at?: string
          work_completed?: string | null
          work_outstanding?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_site_updates_access_fk"
            columns: ["field_access_id"]
            isOneToOne: false
            referencedRelation: "portal_field_access"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_updates_floor_id_fkey"
            columns: ["floor_id"]
            isOneToOne: false
            referencedRelation: "portal_floors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_site_updates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_sites: {
        Row: {
          address: string | null
          archived_at: string | null
          budget_client_visible: boolean
          budget_currency: string
          budget_includes_vat: boolean
          budget_reference: number | null
          city: string | null
          client_id: string
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          postal_code: string | null
          province: string | null
          sort_order: number
          status: string
          updated_at: string
          venue_type: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          archived_at?: string | null
          budget_client_visible?: boolean
          budget_currency?: string
          budget_includes_vat?: boolean
          budget_reference?: number | null
          city?: string | null
          client_id: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          postal_code?: string | null
          province?: string | null
          sort_order?: number
          status?: string
          updated_at?: string
          venue_type?: string | null
        }
        Update: {
          address?: string | null
          archived_at?: string | null
          budget_client_visible?: boolean
          budget_currency?: string
          budget_includes_vat?: boolean
          budget_reference?: number | null
          city?: string | null
          client_id?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          postal_code?: string | null
          province?: string | null
          sort_order?: number
          status?: string
          updated_at?: string
          venue_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_sites_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "portal_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_solution_options: {
        Row: {
          badge: string | null
          balance_incl_vat: number | null
          boq_id: string | null
          client_visible: boolean
          code: string
          comparison_label: string | null
          created_at: string
          deposit_incl_vat: number | null
          exclusions: NonNullable<Json>
          highlights: NonNullable<Json>
          id: string
          name: string
          positioning: string | null
          price_ex_vat: number
          project_id: string
          quote_reference: string | null
          sort_order: number
          status: string
          summary: string | null
          technical_notes: NonNullable<Json>
          total_incl_vat: number
          updated_at: string
          vat_amount: number
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          balance_incl_vat?: number | null
          boq_id?: string | null
          client_visible?: boolean
          code: string
          comparison_label?: string | null
          created_at?: string
          deposit_incl_vat?: number | null
          exclusions?: NonNullable<Json>
          highlights?: NonNullable<Json>
          id?: string
          name: string
          positioning?: string | null
          price_ex_vat?: number
          project_id: string
          quote_reference?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          technical_notes?: NonNullable<Json>
          total_incl_vat?: number
          updated_at?: string
          vat_amount?: number
          vat_rate?: number
        }
        Update: {
          badge?: string | null
          balance_incl_vat?: number | null
          boq_id?: string | null
          client_visible?: boolean
          code?: string
          comparison_label?: string | null
          created_at?: string
          deposit_incl_vat?: number | null
          exclusions?: NonNullable<Json>
          highlights?: NonNullable<Json>
          id?: string
          name?: string
          positioning?: string | null
          price_ex_vat?: number
          project_id?: string
          quote_reference?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          technical_notes?: NonNullable<Json>
          total_incl_vat?: number
          updated_at?: string
          vat_amount?: number
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "portal_solution_options_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_solution_options_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_tasks: {
        Row: {
          created_at: string
          due_date: string | null
          evidence_notes: string | null
          id: string
          owner: string | null
          phase_id: string | null
          priority: string
          project_id: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_date?: string | null
          evidence_notes?: string | null
          id?: string
          owner?: string | null
          phase_id?: string | null
          priority?: string
          project_id: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_date?: string | null
          evidence_notes?: string | null
          id?: string
          owner?: string | null
          phase_id?: string | null
          priority?: string
          project_id?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_tasks_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "portal_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_updates: {
        Row: {
          author_name: string | null
          body: string | null
          created_at: string
          id: string
          posted_at: string
          project_id: string
          status: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          body?: string | null
          created_at?: string
          id?: string
          posted_at?: string
          project_id: string
          status?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_name?: string | null
          body?: string | null
          created_at?: string
          id?: string
          posted_at?: string
          project_id?: string
          status?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_updates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_variations: {
        Row: {
          boq_id: string | null
          client_visible: boolean
          created_at: string
          created_by: string | null
          customer_amount: number
          decided_on: string | null
          description: string | null
          discipline: string | null
          id: string
          notes: string | null
          project_id: string
          raised_on: string
          reference: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          boq_id?: string | null
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          customer_amount?: number
          decided_on?: string | null
          description?: string | null
          discipline?: string | null
          id?: string
          notes?: string | null
          project_id: string
          raised_on?: string
          reference: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          boq_id?: string | null
          client_visible?: boolean
          created_at?: string
          created_by?: string | null
          customer_amount?: number
          decided_on?: string | null
          description?: string | null
          discipline?: string | null
          id?: string
          notes?: string | null
          project_id?: string
          raised_on?: string
          reference?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_variations_boq_id_fkey"
            columns: ["boq_id"]
            isOneToOne: false
            referencedRelation: "portal_boqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_variations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portal_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      site_performance: {
        Row: {
          client_name: string
          created_at: string
          id: string
          issues: string | null
          next_review: string | null
          notes: string | null
          site_name: string
          status: string
          update_date: string
          updated_at: string
          uptime_percent: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          id?: string
          issues?: string | null
          next_review?: string | null
          notes?: string | null
          site_name: string
          status?: string
          update_date?: string
          updated_at?: string
          uptime_percent?: number | null
          user_id: string
        }
        Update: {
          client_name?: string
          created_at?: string
          id?: string
          issues?: string | null
          next_review?: string | null
          notes?: string | null
          site_name?: string
          status?: string
          update_date?: string
          updated_at?: string
          uptime_percent?: number | null
          user_id?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          account_number: string | null
          address: string | null
          category: string | null
          contact_person: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          notes: string | null
          payment_terms: string | null
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          account_number?: string | null
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      technicians: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          phone: string | null
          role: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          phone?: string | null
          role?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          phone?: string | null
          role?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ticket_messages: {
        Row: {
          body: string | null
          channel: string | null
          created_at: string
          direction: string
          id: string
          metadata: Json | null
          status: string | null
          subject: string | null
          ticket_id: string
          to_from: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          channel?: string | null
          created_at?: string
          direction: string
          id?: string
          metadata?: Json | null
          status?: string | null
          subject?: string | null
          ticket_id: string
          to_from?: string | null
        }
        Update: {
          body?: string | null
          channel?: string | null
          created_at?: string
          direction?: string
          id?: string
          metadata?: Json | null
          status?: string | null
          subject?: string | null
          ticket_id?: string
          to_from?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_notes: {
        Row: {
          author_id: string | null
          content: string
          created_at: string | null
          id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          ticket_id: string
        }
        Update: {
          author_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_notes_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          assigned_technician_id: string | null
          caller_company: string | null
          caller_email: string | null
          caller_name: string | null
          caller_phone: string | null
          category: string | null
          channel: string
          company_id: string | null
          created_at: string
          created_by_user_id: string
          details: string | null
          id: string
          location: string | null
          priority: string
          service_category_id: string | null
          status: string
          summary: string
          tracking_ref: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_technician_id?: string | null
          caller_company?: string | null
          caller_email?: string | null
          caller_name?: string | null
          caller_phone?: string | null
          category?: string | null
          channel?: string
          company_id?: string | null
          created_at?: string
          created_by_user_id: string
          details?: string | null
          id?: string
          location?: string | null
          priority?: string
          service_category_id?: string | null
          status?: string
          summary: string
          tracking_ref: string
          updated_at?: string
        }
        Update: {
          assigned_technician_id?: string | null
          caller_company?: string | null
          caller_email?: string | null
          caller_name?: string | null
          caller_phone?: string | null
          category?: string | null
          channel?: string
          company_id?: string | null
          created_at?: string
          created_by_user_id?: string
          details?: string | null
          id?: string
          location?: string | null
          priority?: string
          service_category_id?: string | null
          status?: string
          summary?: string
          tracking_ref?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      voip_providers: {
        Row: {
          account_manager: string | null
          contact_person: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          notes: string | null
          phone: string | null
          services: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_manager?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          notes?: string | null
          phone?: string | null
          services?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          account_manager?: string | null
          contact_person?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          notes?: string | null
          phone?: string | null
          services?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      website_leads: {
        Row: {
          budget_range: string | null
          company: string | null
          consent: boolean
          contacted_at: string | null
          created_at: string
          dedupe_key: string | null
          focus_areas: string[]
          follow_up_notes: string | null
          full_name: string
          gclid: string | null
          id: string
          ip_hash: string | null
          landing_page: string | null
          location: string
          notification_error: string | null
          notification_status: string
          phone: string | null
          project_description: string
          referrer: string | null
          service: string
          source: string
          status: string
          timeline: string | null
          updated_at: string
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          whatsapp: string | null
          work_email: string
        }
        ComputedFields: never
        Insert: {
          budget_range?: string | null
          company?: string | null
          consent?: boolean
          contacted_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          focus_areas?: string[]
          follow_up_notes?: string | null
          full_name: string
          gclid?: string | null
          id?: string
          ip_hash?: string | null
          landing_page?: string | null
          location: string
          notification_error?: string | null
          notification_status?: string
          phone?: string | null
          project_description: string
          referrer?: string | null
          service: string
          source?: string
          status?: string
          timeline?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string | null
          work_email: string
        }
        Update: {
          budget_range?: string | null
          company?: string | null
          consent?: boolean
          contacted_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          focus_areas?: string[]
          follow_up_notes?: string | null
          full_name?: string
          gclid?: string | null
          id?: string
          ip_hash?: string | null
          landing_page?: string | null
          location?: string
          notification_error?: string | null
          notification_status?: string
          phone?: string | null
          project_description?: string
          referrer?: string | null
          service?: string
          source?: string
          status?: string
          timeline?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string | null
          work_email?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      portal_add_floor_cameras: {
        Args: { _cameras: Json; _floor_id: string }
        Returns: number
      }
      portal_bulk_create_markers: { Args: { _payload: Json }; Returns: Json }
      portal_can_manage_project: {
        Args: { _project_id: string }
        Returns: boolean
      }
      portal_client_catalogue: {
        Args: { _project_id: string }
        Returns: {
          default_coverage_radius_m: number
          default_coverage_range: string
          default_fov_deg: number
          default_marker_type: Database["public"]["Enums"]["portal_marker_kind"]
          discipline: string
          id: string
          manufacturer: string
          model: string
          name: string
          sku: string
          specification: string
          unit: string
        }[]
      }
      portal_client_sites: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          city: string
          client_id: string
          id: string
          name: string
          postal_code: string
          province: string
          sort_order: number
          status: string
          venue_type: string
        }[]
      }
      portal_copy_floor_layout: { Args: { _payload: Json }; Returns: Json }
      portal_delete_floor_marker: {
        Args: { _marker_id: string }
        Returns: boolean
      }
      portal_duplicate_marker: {
        Args: { _marker_id: string; _payload?: Json }
        Returns: Json
      }
      portal_generate_missing_cable_routes: {
        Args: { _floor_id?: string; _project_id: string }
        Returns: number
      }
      portal_history_feed: {
        Args: { _id: string; _scope: string }
        Returns: {
          action: string
          actor: string
          created_at: string
          detail: string
          id: string
        }[]
      }
      portal_log_client_activity: {
        Args: {
          _action: string
          _detail: string
          _entity_id: string
          _entity_type: string
          _project_id: string
        }
        Returns: string
      }
      portal_log_client_event: {
        Args: {
          _detail: string
          _entity_id?: string
          _kind: string
          _project_id: string
        }
        Returns: string
      }
      portal_marker_transaction: {
        Args: { _action: string; _payload: Json }
        Returns: Json
      }
      portal_move_floor_markers: { Args: { _moves: Json }; Returns: number }
      portal_next_pack_revision: {
        Args: { _pack_kind: string; _project_id: string }
        Returns: number
      }
      portal_next_proposal_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      portal_place_cameras: { Args: { _payload: Json }; Returns: Json }
      portal_plan_revision_transaction: {
        Args: { _action: string; _payload: Json }
        Returns: Json
      }
      portal_product_lifecycle: {
        Args: { _action: string; _product_id: string }
        Returns: Json
      }
      portal_save_floor_marker: { Args: { _payload: Json }; Returns: string }
      portal_set_client_user_state: {
        Args: {
          _client_user_id: string
          _portal_role?: string
          _status: string
        }
        Returns: Json
      }
      portal_share_accept: {
        Args: {
          _note?: string
          _share_link_id: string
          _snapshot_hash: string
          _user_id?: string
        }
        Returns: Json
      }
      portal_share_path_allowed: {
        Args: { _path: string; _project_id: string }
        Returns: boolean
      }
      portal_share_register_view: {
        Args: { _share_link_id: string }
        Returns: undefined
      }
      portal_sync_boq_from_plan: { Args: { _boq_id: string }; Returns: Json }
      portal_update_cable_route_waypoints: {
        Args: { _route_id: string; _waypoints: Json }
        Returns: number
      }
      portal_update_camera_optics: { Args: { _updates: Json }; Returns: number }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "siyakha_admin"
        | "partner_engineer"
        | "super_admin"
        | "project_manager"
        | "engineer"
        | "client_admin"
        | "client_editor"
        | "client_viewer"
      portal_marker_kind:
        | "wifi_ap"
        | "camera"
        | "rack"
        | "cable_route"
        | "other"
        | "switch"
        | "nvr"
        | "router_firewall"
        | "data_point"
        | "fibre_agg_switch"
        | "fibre_liu"
        | "fibre_splice"
        | "patch_panel"
        | "access_control"
        | "note_marker"
        | "fire_device"
        | "power_saving_device"
        | "automation_device"
      portal_marker_state: "planned" | "installed" | "tested" | "active"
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
      app_role: [
        "admin",
        "moderator",
        "user",
        "siyakha_admin",
        "partner_engineer",
        "super_admin",
        "project_manager",
        "engineer",
        "client_admin",
        "client_editor",
        "client_viewer",
      ],
      portal_marker_kind: [
        "wifi_ap",
        "camera",
        "rack",
        "cable_route",
        "other",
        "switch",
        "nvr",
        "router_firewall",
        "data_point",
        "fibre_agg_switch",
        "fibre_liu",
        "fibre_splice",
        "patch_panel",
        "access_control",
        "note_marker",
        "fire_device",
        "power_saving_device",
        "automation_device",
      ],
      portal_marker_state: ["planned", "installed", "tested", "active"],
    },
  },
} as const
