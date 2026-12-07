export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      accounts: {
        Row: {
          affiliate_code: string | null;
          clerk_id: string;
          created_at: string;
          email: string;
          id: string;
          plan_tier: string;
          stripe_customer_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          affiliate_code?: string | null;
          clerk_id: string;
          created_at?: string;
          email: string;
          id?: string;
          plan_tier?: string;
          stripe_customer_id?: string | null;
        };
        Update: {
          affiliate_code?: string | null;
          clerk_id?: string;
          created_at?: string;
          email?: string;
          id?: string;
          plan_tier?: string;
          stripe_customer_id?: string | null;
        };
        Relationships: [];
      };
      analytics_events: {
        Row: {
          block_id: string | null;
          country_code: string | null;
          created_at: string;
          event_type: string;
          id: string;
          profile_id: string;
          qr_code_id: string | null;
          referrer: string | null;
          visitor_hash: string | null;
        };
        ComputedFields: never;
        Insert: {
          block_id?: string | null;
          country_code?: string | null;
          created_at?: string;
          event_type: string;
          id?: string;
          profile_id: string;
          qr_code_id?: string | null;
          referrer?: string | null;
          visitor_hash?: string | null;
        };
        Update: {
          block_id?: string | null;
          country_code?: string | null;
          created_at?: string;
          event_type?: string;
          id?: string;
          profile_id?: string;
          qr_code_id?: string | null;
          referrer?: string | null;
          visitor_hash?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "analytics_events_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "analytics_events_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "analytics_events_qr_code_id_fkey";
            columns: ["qr_code_id"];
            isOneToOne: false;
            referencedRelation: "qr_codes";
            referencedColumns: ["id"];
          },
        ];
      };
      api_keys: {
        Row: {
          account_id: string;
          created_at: string;
          id: string;
          key_hash: string;
          label: string | null;
          last_used_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          created_at?: string;
          id?: string;
          key_hash: string;
          label?: string | null;
          last_used_at?: string | null;
        };
        Update: {
          account_id?: string;
          created_at?: string;
          id?: string;
          key_hash?: string;
          label?: string | null;
          last_used_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "api_keys_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
        ];
      };
      audience_leads: {
        Row: {
          block_id: string | null;
          created_at: string;
          email: string | null;
          form_data: NonNullable<Json>;
          id: string;
          profile_id: string;
        };
        ComputedFields: never;
        Insert: {
          block_id?: string | null;
          created_at?: string;
          email?: string | null;
          form_data?: NonNullable<Json>;
          id?: string;
          profile_id: string;
        };
        Update: {
          block_id?: string | null;
          created_at?: string;
          email?: string | null;
          form_data?: NonNullable<Json>;
          id?: string;
          profile_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "audience_leads_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "audience_leads_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      blocks: {
        Row: {
          animation: string | null;
          config: NonNullable<Json>;
          created_at: string;
          id: string;
          is_active: boolean;
          layout: string;
          parent_folder_id: string | null;
          position: number;
          profile_id: string;
          schedule: NonNullable<Json>;
          tab_id: string | null;
          thumbnail_url: string | null;
          title: string | null;
          type: string;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          animation?: string | null;
          config?: NonNullable<Json>;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          layout?: string;
          parent_folder_id?: string | null;
          position: number;
          profile_id: string;
          schedule?: NonNullable<Json>;
          tab_id?: string | null;
          thumbnail_url?: string | null;
          title?: string | null;
          type: string;
          url?: string | null;
        };
        Update: {
          animation?: string | null;
          config?: NonNullable<Json>;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          layout?: string;
          parent_folder_id?: string | null;
          position?: number;
          profile_id?: string;
          schedule?: NonNullable<Json>;
          tab_id?: string | null;
          thumbnail_url?: string | null;
          title?: string | null;
          type?: string;
          url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "blocks_parent_folder_id_fkey";
            columns: ["parent_folder_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "blocks_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "blocks_tab_id_fkey";
            columns: ["tab_id"];
            isOneToOne: false;
            referencedRelation: "profile_tabs";
            referencedColumns: ["id"];
          },
        ];
      };
      profile_members: {
        Row: {
          clerk_id: string;
          created_at: string;
          profile_id: string;
          role: string;
        };
        ComputedFields: never;
        Insert: {
          clerk_id: string;
          created_at?: string;
          profile_id: string;
          role: string;
        };
        Update: {
          clerk_id?: string;
          created_at?: string;
          profile_id?: string;
          role?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_members_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profile_tabs: {
        Row: {
          id: string;
          position: number;
          profile_id: string;
          slug: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          position: number;
          profile_id: string;
          slug: string;
          title: string;
        };
        Update: {
          id?: string;
          position?: number;
          profile_id?: string;
          slug?: string;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_tabs_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          account_id: string;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          custom_domain: string | null;
          display_name: string | null;
          id: string;
          integrations: NonNullable<Json>;
          is_verified: boolean;
          redirect_config: NonNullable<Json>;
          seo_metadata: NonNullable<Json>;
          theme_id: string;
          theme_settings: NonNullable<Json>;
          timezone: string;
          username: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          custom_domain?: string | null;
          display_name?: string | null;
          id?: string;
          integrations?: NonNullable<Json>;
          is_verified?: boolean;
          redirect_config?: NonNullable<Json>;
          seo_metadata?: NonNullable<Json>;
          theme_id?: string;
          theme_settings?: NonNullable<Json>;
          timezone?: string;
          username: string;
        };
        Update: {
          account_id?: string;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          custom_domain?: string | null;
          display_name?: string | null;
          id?: string;
          integrations?: NonNullable<Json>;
          is_verified?: boolean;
          redirect_config?: NonNullable<Json>;
          seo_metadata?: NonNullable<Json>;
          theme_id?: string;
          theme_settings?: NonNullable<Json>;
          timezone?: string;
          username?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "accounts";
            referencedColumns: ["id"];
          },
        ];
      };
      qr_codes: {
        Row: {
          created_at: string;
          destination_url: string;
          id: string;
          profile_id: string;
          short_code: string;
          style_config: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          destination_url: string;
          id?: string;
          profile_id: string;
          short_code: string;
          style_config?: NonNullable<Json>;
        };
        Update: {
          created_at?: string;
          destination_url?: string;
          id?: string;
          profile_id?: string;
          short_code?: string;
          style_config?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: "qr_codes_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
