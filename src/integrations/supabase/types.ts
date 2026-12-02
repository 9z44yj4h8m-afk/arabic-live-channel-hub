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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      category_labels: {
        Row: {
          key: string
          label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          key: string
          label: string
          updated_at?: string
        }
        Update: {
          key?: string
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      channel_catalog_entries: {
        Row: {
          channel: NonNullable<Json>
          deleted: boolean
          hidden: boolean
          id: string
          position: number
        }
        ComputedFields: never
        Insert: {
          channel: NonNullable<Json>
          deleted?: boolean
          hidden?: boolean
          id: string
          position: number
        }
        Update: {
          channel?: NonNullable<Json>
          deleted?: boolean
          hidden?: boolean
          id?: string
          position?: number
        }
        Relationships: []
      }
      channel_catalog_state: {
        Row: {
          id: number
          revision: number
          sections: Json | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          revision?: number
          sections?: Json | null
        }
        Update: {
          id?: number
          revision?: number
          sections?: Json | null
        }
        Relationships: []
      }
      site_design_settings: {
        Row: {
          config: NonNullable<Json>
          id: string
          revision: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          id: string
          revision?: number
          updated_at?: string
        }
        Update: {
          config?: NonNullable<Json>
          id?: string
          revision?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      xtream_connections: {
        Row: {
          encrypted_credentials: string
          id: number
          revision: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          encrypted_credentials: string
          id?: number
          revision?: number
          updated_at?: string
        }
        Update: {
          encrypted_credentials?: string
          id?: number
          revision?: number
          updated_at?: string
        }
        Relationships: []
      }
      xtream_items: {
        Row: {
          category: string
          deleted: boolean
          episode: number
          extension: string
          hidden: boolean
          id: string
          kind: string
          name: string
          parent_id: string
          position: number
          remote_id: string
          season: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          deleted?: boolean
          episode?: number
          extension?: string
          hidden?: boolean
          id?: string
          kind: string
          name: string
          parent_id?: string
          position?: number
          remote_id: string
          season?: number
          updated_at?: string
        }
        Update: {
          category?: string
          deleted?: boolean
          episode?: number
          extension?: string
          hidden?: boolean
          id?: string
          kind?: string
          name?: string
          parent_id?: string
          position?: number
          remote_id?: string
          season?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      save_catalog_with_sections: {
        Args: { entries: Json; expected_revision: number; sections: Json }
        Returns: number
      }
      save_channel_catalog: {
        Args: { entries: Json; expected_revision: number }
        Returns: number
      }
      save_site_design: {
        Args: { expected_revision: number; payload: Json; publish?: boolean }
        Returns: number
      }
      save_xtream_connection: {
        Args: { ciphertext: string; expected_revision: number }
        Returns: number
      }
      sync_xtream_items: {
        Args: {
          expected_revision: number
          payload: Json
          target_kind: string
          target_parent: string
        }
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
