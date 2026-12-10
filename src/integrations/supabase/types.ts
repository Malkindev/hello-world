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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id: string
          phone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          created_at: string
          status: string
          items: Json
          subtotal: number
          delivery: number
          total: number
          customer_user_id: string | null
          customer_name: string
          customer_phone: string
          customer_email: string
          customer_location: string
          customer_address: string
          payment_method: string
          mpesa_confirmation_message: string
          history: Json
        }
        Insert: {
          id: string
          created_at?: string
          status?: string
          items?: Json
          subtotal?: number
          delivery?: number
          total?: number
          customer_user_id?: string | null
          customer_name: string
          customer_phone: string
          customer_email?: string
          customer_location: string
          customer_address: string
          payment_method: string
          mpesa_confirmation_message?: string
          history?: Json
        }
        Update: {
          id?: string
          created_at?: string
          status?: string
          items?: Json
          subtotal?: number
          delivery?: number
          total?: number
          customer_user_id?: string | null
          customer_name?: string
          customer_phone?: string
          customer_email?: string
          customer_location?: string
          customer_address?: string
          payment_method?: string
          mpesa_confirmation_message?: string
          history?: Json
        }
        Relationships: []
      }
      payment_settings: {
        Row: { id: string; pochi_number: string; updated_at: string }
        Insert: { id?: string; pochi_number: string; updated_at?: string }
        Update: { id?: string; pochi_number?: string; updated_at?: string }
        Relationships: []
      }
      products: {
        Row: {
          id: string
          slug: string
          kind: string
          brand: string
          model: string
          name: string
          categories: Json
          accessory_type: string | null
          storage: string
          storage_options: Json
          ram: string
          network: string
          os: string
          condition: string
          price: number
          original_price: number | null
          lipa_mdogo_start_amount: number | null
          lipa_mdogo_start_frequency: string | null
          images: Json
          colors: Json
          display: string
          camera: string
          battery: string
          charging: string
          processor: string
          dimensions: string
          warranty: string
          in_box: Json
          description: string
          stock: number
          sold_out: boolean
          popularity: number
          featured: boolean
          created_at: string
          updated_at: string
          is_published: boolean
        }
        Insert: {
          id: string
          slug: string
          kind: string
          brand: string
          model: string
          name: string
          categories: Json
          accessory_type?: string | null
          storage: string
          storage_options: Json
          ram: string
          network: string
          os: string
          condition: string
          price: number
          original_price?: number | null
          lipa_mdogo_start_amount?: number | null
          lipa_mdogo_start_frequency?: string | null
          images: Json
          colors: Json
          display: string
          camera: string
          battery: string
          charging: string
          processor: string
          dimensions: string
          warranty: string
          in_box: Json
          description: string
          stock: number
          sold_out?: boolean
          popularity: number
          featured?: boolean
          created_at?: string
          updated_at?: string
          is_published?: boolean
        }
        Update: {
          id?: string
          slug?: string
          kind?: string
          brand?: string
          model?: string
          name?: string
          categories?: Json
          accessory_type?: string | null
          storage?: string
          storage_options?: Json
          ram?: string
          network?: string
          os?: string
          condition?: string
          price?: number
          original_price?: number | null
          lipa_mdogo_start_amount?: number | null
          lipa_mdogo_start_frequency?: string | null
          images?: Json
          colors?: Json
          display?: string
          camera?: string
          battery?: string
          charging?: string
          processor?: string
          dimensions?: string
          warranty?: string
          in_box?: Json
          description?: string
          stock?: number
          sold_out?: boolean
          popularity?: number
          featured?: boolean
          created_at?: string
          updated_at?: string
          is_published?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const