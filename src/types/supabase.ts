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
      designs: {
        Row: {
          created_at: string;
          description: string | null;
          hobbit_id: string;
          id: string;
          items: Json[];
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          hobbit_id: string;
          id?: string;
          items?: Json[];
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          hobbit_id?: string;
          id?: string;
          items?: Json[];
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "designs_hobbit_id_fkey";
            columns: ["hobbit_id"];
            isOneToOne: false;
            referencedRelation: "hobbits";
            referencedColumns: ["id"];
          },
        ];
      };
      hobbits: {
        Row: {
          area: "design" | "action" | "hold_delete" | "leave_action";
          check_items: Json[] | null;
          created_at: string;
          description: string | null;
          has_design: boolean;
          id: string;
          is_left: boolean;
          left_to_note: string | null;
          position: Json | null;
          project_id: string;
          status: "active" | "completed" | "deleted" | "released";
          title: string;
          updated_at: string;
        };
        Insert: {
          area: "design" | "action" | "hold_delete" | "leave_action";
          check_items?: Json[] | null;
          created_at?: string;
          description?: string | null;
          has_design?: boolean;
          id?: string;
          is_left?: boolean;
          left_to_note?: string | null;
          position?: Json | null;
          project_id: string;
          status?: "active" | "completed" | "deleted" | "released";
          title: string;
          updated_at?: string;
        };
        Update: {
          area?: "design" | "action" | "hold_delete" | "leave_action";
          check_items?: Json[] | null;
          created_at?: string;
          description?: string | null;
          has_design?: boolean;
          id?: string;
          is_left?: boolean;
          left_to_note?: string | null;
          position?: Json | null;
          project_id?: string;
          status?: "active" | "completed" | "deleted" | "released";
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "hobbits_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      novels: {
        Row: {
          content: string | null;
          created_at: string;
          design_id: string | null;
          hobbit_id: string;
          id: string;
          is_published: boolean;
          label: string;
          note: string | null;
          published_at: string | null;
          updated_at: string;
        };
        Insert: {
          content?: string | null;
          created_at?: string;
          design_id?: string | null;
          hobbit_id: string;
          id?: string;
          is_published?: boolean;
          label: string;
          note?: string | null;
          published_at?: string | null;
          updated_at?: string;
        };
        Update: {
          content?: string | null;
          created_at?: string;
          design_id?: string | null;
          hobbit_id?: string;
          id?: string;
          is_published?: boolean;
          label?: string;
          note?: string | null;
          published_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "novels_hobbit_id_fkey";
            columns: ["hobbit_id"];
            isOneToOne: false;
            referencedRelation: "hobbits";
            referencedColumns: ["id"];
          },
        ];
      };
      projects: {
        Row: {
          created_at: string;
          do: string;
          id: string;
          name: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          do: string;
          id?: string;
          name: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          do?: string;
          id?: string;
          name?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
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
