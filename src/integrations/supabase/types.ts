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
      aceites_legais: {
        Row: {
          created_at: string
          data_aceite: string
          id: string
          ip: string | null
          user_id: string
          versao_privacidade: string
          versao_termos: string
        }
        Insert: {
          created_at?: string
          data_aceite?: string
          id?: string
          ip?: string | null
          user_id: string
          versao_privacidade: string
          versao_termos: string
        }
        Update: {
          created_at?: string
          data_aceite?: string
          id?: string
          ip?: string | null
          user_id?: string
          versao_privacidade?: string
          versao_termos?: string
        }
        Relationships: []
      }
      antifuro_policies: {
        Row: {
          business_id: string
          confirmation_hours: number | null
          deposit_percentage: number | null
          deposit_value_cents: number | null
          policy_type: string
          reminder_hours: number | null
          updated_at: string
        }
        Insert: {
          business_id: string
          confirmation_hours?: number | null
          deposit_percentage?: number | null
          deposit_value_cents?: number | null
          policy_type?: string
          reminder_hours?: number | null
          updated_at?: string
        }
        Update: {
          business_id?: string
          confirmation_hours?: number | null
          deposit_percentage?: number | null
          deposit_value_cents?: number | null
          policy_type?: string
          reminder_hours?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "antifuro_policies_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      anuncios: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          imagem_url: string
          link_checkout: string | null
          segmento: string
          titulo: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          imagem_url: string
          link_checkout?: string | null
          segmento: string
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          imagem_url?: string
          link_checkout?: string | null
          segmento?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      appointment_reminders: {
        Row: {
          appointment_id: string
          business_id: string
          error: string | null
          id: string
          kind: string
          provider_message_id: string | null
          responded_at: string | null
          response: string | null
          sent_at: string | null
          status: string
          template_name: string
          to_phone: string
        }
        Insert: {
          appointment_id: string
          business_id: string
          error?: string | null
          id?: string
          kind?: string
          provider_message_id?: string | null
          responded_at?: string | null
          response?: string | null
          sent_at?: string | null
          status?: string
          template_name: string
          to_phone: string
        }
        Update: {
          appointment_id?: string
          business_id?: string
          error?: string | null
          id?: string
          kind?: string
          provider_message_id?: string | null
          responded_at?: string | null
          response?: string | null
          sent_at?: string | null
          status?: string
          template_name?: string
          to_phone?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_reminders_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          antifuro_accepted: boolean
          antifuro_snapshot: string | null
          business_id: string
          client_id: string
          created_at: string
          ends_at: string
          id: string
          notes: string | null
          professional_id: string
          service_id: string
          starts_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          updated_at: string
        }
        Insert: {
          antifuro_accepted?: boolean
          antifuro_snapshot?: string | null
          business_id: string
          client_id: string
          created_at?: string
          ends_at: string
          id?: string
          notes?: string | null
          professional_id: string
          service_id: string
          starts_at: string
          status?: Database["public"]["Enums"]["appointment_status"]
          updated_at?: string
        }
        Update: {
          antifuro_accepted?: boolean
          antifuro_snapshot?: string | null
          business_id?: string
          client_id?: string
          created_at?: string
          ends_at?: string
          id?: string
          notes?: string | null
          professional_id?: string
          service_id?: string
          starts_at?: string
          status?: Database["public"]["Enums"]["appointment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos_globais: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          mensagem: string
          tipo: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      businesses: {
        Row: {
          address: string | null
          closing_time: string | null
          created_at: string
          id: string
          logo_url: string | null
          name: string
          opening_time: string | null
          phone: string | null
          reminder_hours_before: number
          reminders_enabled: boolean
          vertical: Database["public"]["Enums"]["business_vertical"]
          working_hours: Json | null
        }
        Insert: {
          address?: string | null
          closing_time?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          opening_time?: string | null
          phone?: string | null
          reminder_hours_before?: number
          reminders_enabled?: boolean
          vertical?: Database["public"]["Enums"]["business_vertical"]
          working_hours?: Json | null
        }
        Update: {
          address?: string | null
          closing_time?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          opening_time?: string | null
          phone?: string | null
          reminder_hours_before?: number
          reminders_enabled?: boolean
          vertical?: Database["public"]["Enums"]["business_vertical"]
          working_hours?: Json | null
        }
        Relationships: []
      }
      central_autoreply_log: {
        Row: {
          last_sent_at: string
          phone: string
        }
        Insert: {
          last_sent_at?: string
          phone: string
        }
        Update: {
          last_sent_at?: string
          phone?: string
        }
        Relationships: []
      }
      clients: {
        Row: {
          avatar_url: string | null
          business_id: string
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          whatsapp_opt_out: boolean
        }
        Insert: {
          avatar_url?: string | null
          business_id: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          whatsapp_opt_out?: boolean
        }
        Update: {
          avatar_url?: string | null
          business_id?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          whatsapp_opt_out?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "clients_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          business_id: string
          client_id: string | null
          created_at: string
          id: string
          last_message_at: string | null
          status: string
        }
        Insert: {
          business_id: string
          client_id?: string | null
          created_at?: string
          id?: string
          last_message_at?: string | null
          status?: string
        }
        Update: {
          business_id?: string
          client_id?: string | null
          created_at?: string
          id?: string
          last_message_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_access: {
        Row: {
          business_id: string
          name: string
          password_hash: string
          updated_at: string
        }
        Insert: {
          business_id: string
          name: string
          password_hash: string
          updated_at?: string
        }
        Update: {
          business_id?: string
          name?: string
          password_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_access_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          business_id: string
          conversation_id: string
          created_at: string
          direction: string
          from_phone: string | null
          id: string
          provider_message_id: string | null
          status: string | null
          to_phone: string | null
        }
        Insert: {
          body: string
          business_id: string
          conversation_id: string
          created_at?: string
          direction: string
          from_phone?: string | null
          id?: string
          provider_message_id?: string | null
          status?: string | null
          to_phone?: string | null
        }
        Update: {
          body?: string
          business_id?: string
          conversation_id?: string
          created_at?: string
          direction?: string
          from_phone?: string | null
          id?: string
          provider_message_id?: string | null
          status?: string | null
          to_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_config: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      product_movements: {
        Row: {
          appointment_id: string | null
          business_id: string
          buyer_name: string | null
          client_id: string | null
          created_at: string
          id: string
          occurred_at: string
          product_id: string
          qty: number
          total_cents: number | null
          type: string
          unit_price_cents: number | null
        }
        Insert: {
          appointment_id?: string | null
          business_id: string
          buyer_name?: string | null
          client_id?: string | null
          created_at?: string
          id?: string
          occurred_at?: string
          product_id: string
          qty: number
          total_cents?: number | null
          type: string
          unit_price_cents?: number | null
        }
        Update: {
          appointment_id?: string | null
          business_id?: string
          buyer_name?: string | null
          client_id?: string | null
          created_at?: string
          id?: string
          occurred_at?: string
          product_id?: string
          qty?: number
          total_cents?: number | null
          type?: string
          unit_price_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_movements_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_movements_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_movements_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean
          business_id: string
          created_at: string
          id: string
          name: string
          price_cents: number
          stock_qty: number
        }
        Insert: {
          active?: boolean
          business_id: string
          created_at?: string
          id?: string
          name: string
          price_cents?: number
          stock_qty?: number
        }
        Update: {
          active?: boolean
          business_id?: string
          created_at?: string
          id?: string
          name?: string
          price_cents?: number
          stock_qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "products_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      professionals: {
        Row: {
          active: boolean
          business_id: string
          commission_percentage: number | null
          compensation_type: string
          created_at: string
          id: string
          name: string
          salary_cents: number | null
          specialty: string | null
        }
        Insert: {
          active?: boolean
          business_id: string
          commission_percentage?: number | null
          compensation_type?: string
          created_at?: string
          id?: string
          name: string
          salary_cents?: number | null
          specialty?: string | null
        }
        Update: {
          active?: boolean
          business_id?: string
          commission_percentage?: number | null
          compensation_type?: string
          created_at?: string
          id?: string
          name?: string
          salary_cents?: number | null
          specialty?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "professionals_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          business_id: string
          created_at: string
          id: string
          manual_visto_em: string | null
          name: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          business_id: string
          created_at?: string
          id?: string
          manual_visto_em?: string | null
          name: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          id?: string
          manual_visto_em?: string | null
          name?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      service_executions: {
        Row: {
          appointment_id: string | null
          business_id: string
          client_id: string
          created_at: string
          id: string
          performed_at: string
          professional_id: string
          service_id: string
          service_price_cents: number
        }
        Insert: {
          appointment_id?: string | null
          business_id: string
          client_id: string
          created_at?: string
          id?: string
          performed_at?: string
          professional_id: string
          service_id: string
          service_price_cents?: number
        }
        Update: {
          appointment_id?: string | null
          business_id?: string
          client_id?: string
          created_at?: string
          id?: string
          performed_at?: string
          professional_id?: string
          service_id?: string
          service_price_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_executions_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_executions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_executions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_executions_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_executions_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          active: boolean
          business_id: string
          created_at: string
          duration_minutes: number
          id: string
          name: string
          price_cents: number
        }
        Insert: {
          active?: boolean
          business_id: string
          created_at?: string
          duration_minutes?: number
          id?: string
          name: string
          price_cents?: number
        }
        Update: {
          active?: boolean
          business_id?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          name?: string
          price_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          acesso_valido_ate: string | null
          cancel_at_period_end: boolean | null
          canceled_at: string | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          metodo_pagamento: string | null
          mp_payer_email: string | null
          mp_payment_id: string | null
          mp_preapproval_id: string | null
          plan_name: string
          status: string
          stripe_customer_id: string | null
          stripe_price_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          acesso_valido_ate?: string | null
          cancel_at_period_end?: boolean | null
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metodo_pagamento?: string | null
          mp_payer_email?: string | null
          mp_payment_id?: string | null
          mp_preapproval_id?: string | null
          plan_name?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          acesso_valido_ate?: string | null
          cancel_at_period_end?: boolean | null
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metodo_pagamento?: string | null
          mp_payer_email?: string | null
          mp_payment_id?: string | null
          mp_preapproval_id?: string | null
          plan_name?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["platform_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["platform_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["platform_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_connections: {
        Row: {
          access_token: string | null
          ai_name: string | null
          business_id: string
          connected_at: string | null
          instance_name: string | null
          is_on_biz_app: boolean
          openai_model: string | null
          phone_number: string | null
          phone_number_id: string | null
          qr_code: string | null
          services_info: string | null
          status: string
          system_prompt: string | null
          updated_at: string
          waba_id: string | null
          working_hours: string | null
        }
        Insert: {
          access_token?: string | null
          ai_name?: string | null
          business_id: string
          connected_at?: string | null
          instance_name?: string | null
          is_on_biz_app?: boolean
          openai_model?: string | null
          phone_number?: string | null
          phone_number_id?: string | null
          qr_code?: string | null
          services_info?: string | null
          status?: string
          system_prompt?: string | null
          updated_at?: string
          waba_id?: string | null
          working_hours?: string | null
        }
        Update: {
          access_token?: string | null
          ai_name?: string | null
          business_id?: string
          connected_at?: string | null
          instance_name?: string | null
          is_on_biz_app?: boolean
          openai_model?: string | null
          phone_number?: string | null
          phone_number_id?: string | null
          qr_code?: string | null
          services_info?: string | null
          status?: string
          system_prompt?: string | null
          updated_at?: string
          waba_id?: string | null
          working_hours?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_connections_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_templates: {
        Row: {
          body: string
          body_examples: Json
          buttons: Json
          category: string
          created_at: string
          footer: string | null
          id: string
          language: string
          meta_template_id: string | null
          name: string
          rejection_reason: string | null
          status: string
          updated_at: string
        }
        Insert: {
          body: string
          body_examples?: Json
          buttons?: Json
          category?: string
          created_at?: string
          footer?: string | null
          id?: string
          language?: string
          meta_template_id?: string | null
          name: string
          rejection_reason?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          body?: string
          body_examples?: Json
          buttons?: Json
          category?: string
          created_at?: string
          footer?: string | null
          id?: string
          language?: string
          meta_template_id?: string | null
          name?: string
          rejection_reason?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_current_business_id: { Args: never; Returns: string }
      get_my_reminder_usage: {
        Args: never
        Returns: {
          cap: number
          sent: number
        }[]
      }
      get_professional_compensation: {
        Args: { _professional_id: string }
        Returns: {
          commission_percentage: number
          compensation_type: string
          salary_cents: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["platform_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_business_member: { Args: { _business_id: string }; Returns: boolean }
      is_business_owner: { Args: { _business_id: string }; Returns: boolean }
      verify_finance_access: {
        Args: { _business_id: string; _name: string; _password: string }
        Returns: boolean
      }
      whatsapp_connect_enabled: { Args: never; Returns: boolean }
      whatsapp_ia_status: {
        Args: never
        Returns: {
          disponivel_em: string
          habilitado: boolean
        }[]
      }
    }
    Enums: {
      app_role: "owner" | "professional" | "reception"
      appointment_status: "scheduled" | "confirmed" | "cancelled" | "done"
      business_vertical: "barbearia" | "salao"
      platform_role: "admin" | "user"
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
      app_role: ["owner", "professional", "reception"],
      appointment_status: ["scheduled", "confirmed", "cancelled", "done"],
      business_vertical: ["barbearia", "salao"],
      platform_role: ["admin", "user"],
    },
  },
} as const
