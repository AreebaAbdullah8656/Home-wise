export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          currency: string;
          amount_currency: string;
          location: string | null;
          location_lat: number | null;
          location_lng: number | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          currency?: string;
          amount_currency?: string;
          location?: string | null;
          location_lat?: number | null;
          location_lng?: number | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string | null;
          currency?: string;
          amount_currency?: string;
          location?: string | null;
          location_lat?: number | null;
          location_lng?: number | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      user_preferences: {
        Row: {
          user_id: string;
          budget_alerts_enabled: boolean;
          notification_preferences: Json;
          privacy_preferences: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          budget_alerts_enabled?: boolean;
          notification_preferences?: Json;
          privacy_preferences?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          budget_alerts_enabled?: boolean;
          notification_preferences?: Json;
          privacy_preferences?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          is_default: boolean;
          spending_limit: number | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          is_default?: boolean;
          spending_limit?: number | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          is_default?: boolean;
          spending_limit?: number | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      monthly_budgets: {
        Row: {
          id: string;
          user_id: string;
          year_month: string;
          month_key: string;
          total_amount: number;
          carried_over: number;
          savings_allocation: number;
          emergency_allocation: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          year_month: string;
          total_amount?: number;
          carried_over?: number;
          savings_allocation?: number;
          emergency_allocation?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          year_month?: string;
          total_amount?: number;
          carried_over?: number;
          savings_allocation?: number;
          emergency_allocation?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      bills: {
        Row: {
          id: string;
          user_id: string;
          store_name: string | null;
          purchase_date: string | null;
          total_amount: number | null;
          storage_path: string | null;
          mime_type: string | null;
          status: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          store_name?: string | null;
          purchase_date?: string | null;
          total_amount?: number | null;
          storage_path?: string | null;
          mime_type?: string | null;
          status?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          store_name?: string | null;
          purchase_date?: string | null;
          total_amount?: number | null;
          storage_path?: string | null;
          mime_type?: string | null;
          status?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      bill_items: {
        Row: {
          id: string;
          bill_id: string;
          user_id: string;
          product_name: string;
          quantity: number | null;
          unit_price: number | null;
          line_total: number | null;
          category_suggestion: string | null;
          category_id: string | null;
          is_confirmed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          bill_id: string;
          user_id: string;
          product_name: string;
          quantity?: number | null;
          unit_price?: number | null;
          line_total?: number | null;
          category_suggestion?: string | null;
          category_id?: string | null;
          is_confirmed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          bill_id?: string;
          user_id?: string;
          product_name?: string;
          quantity?: number | null;
          unit_price?: number | null;
          line_total?: number | null;
          category_suggestion?: string | null;
          category_id?: string | null;
          is_confirmed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      expenses: {
        Row: {
          id: string;
          user_id: string;
          category_id: string | null;
          name: string;
          amount: number;
          expense_date: string;
          month_key: string;
          payment_method: string | null;
          notes: string | null;
          source: string;
          bill_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          category_id?: string | null;
          name: string;
          amount: number;
          expense_date?: string;
          payment_method?: string | null;
          notes?: string | null;
          source?: string;
          bill_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          category_id?: string | null;
          name?: string;
          amount?: number;
          expense_date?: string;
          payment_method?: string | null;
          notes?: string | null;
          source?: string;
          bill_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      savings_goals: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          target_amount: number;
          allocated_amount: number;
          actual_amount: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          target_amount?: number;
          allocated_amount?: number;
          actual_amount?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          target_amount?: number;
          allocated_amount?: number;
          actual_amount?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      emergency_funds: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          target_amount: number;
          allocated_amount: number;
          actual_amount: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name?: string;
          target_amount?: number;
          allocated_amount?: number;
          actual_amount?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          target_amount?: number;
          allocated_amount?: number;
          actual_amount?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      grocery_items: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          quantity: string | null;
          estimated_price: number | null;
          actual_price: number | null;
          priority: string;
          is_purchased: boolean;
          expense_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          quantity?: string | null;
          estimated_price?: number | null;
          actual_price?: number | null;
          priority?: string;
          is_purchased?: boolean;
          expense_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          quantity?: string | null;
          estimated_price?: number | null;
          actual_price?: number | null;
          priority?: string;
          is_purchased?: boolean;
          expense_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      inventory_items: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string;
          quantity: number;
          purchase_date: string | null;
          price: number | null;
          notes: string | null;
          stock_status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category?: string;
          quantity?: number;
          purchase_date?: string | null;
          price?: number | null;
          notes?: string | null;
          stock_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          category?: string;
          quantity?: number;
          purchase_date?: string | null;
          price?: number | null;
          notes?: string | null;
          stock_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      saved_recommendations: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          payload: Json;
          is_sample: boolean;
          dismissed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          payload?: Json;
          is_sample?: boolean;
          dismissed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          payload?: Json;
          is_sample?: boolean;
          dismissed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      bookmarked_tips: {
        Row: {
          id: string;
          user_id: string;
          tip_key: string;
          tip_title: string;
          tip_body: string | null;
          tip_category: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tip_key: string;
          tip_title: string;
          tip_body?: string | null;
          tip_category?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          tip_key?: string;
          tip_title?: string;
          tip_body?: string | null;
          tip_category?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      ai_saving_tips_cache: {
        Row: {
          user_id: string;
          tips: Json;
          generated_at: string;
          model: string | null;
          refresh_count: number;
          refresh_window_start: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          tips?: Json;
          generated_at?: string;
          model?: string | null;
          refresh_count?: number;
          refresh_window_start?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          tips?: Json;
          generated_at?: string;
          model?: string | null;
          refresh_count?: number;
          refresh_window_start?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      fx_rates: {
        Row: {
          base_currency: string;
          quote_currency: string;
          rate: number;
          provider: string;
          fetched_at: string;
        };
        Insert: {
          base_currency: string;
          quote_currency: string;
          rate: number;
          provider?: string;
          fetched_at?: string;
        };
        Update: {
          base_currency?: string;
          quote_currency?: string;
          rate?: number;
          provider?: string;
          fetched_at?: string;
        };
        Relationships: [];
      };
      currency_conversion_events: {
        Row: {
          id: string;
          user_id: string;
          from_currency: string;
          to_currency: string;
          rate: number;
          provider: string | null;
          snapshot: Json;
          created_at: string;
          reversed_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          from_currency: string;
          to_currency: string;
          rate: number;
          provider?: string | null;
          snapshot: Json;
          created_at?: string;
          reversed_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          from_currency?: string;
          to_currency?: string;
          rate?: number;
          provider?: string | null;
          snapshot?: Json;
          created_at?: string;
          reversed_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
