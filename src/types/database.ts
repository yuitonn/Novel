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
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          do: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          do: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          do?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      hobbits: {
        Row: {
          id: string;
          project_id: string;
          title: string;
          description: string | null;
          quadrant: "design" | "action" | "hold_delete" | "leave_action";
          has_design: boolean;
          is_left: boolean;
          left_to_note: string | null;
          status: "active" | "completed" | "deleted" | "released";
          position: Json | null;
          check_items: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          title: string;
          description?: string | null;
          quadrant: "design" | "action" | "hold_delete" | "leave_action";
          has_design?: boolean;
          is_left?: boolean;
          left_to_note?: string | null;
          status?: "active" | "completed" | "deleted" | "released";
          position?: Json | null;
          check_items?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          quadrant?: "design" | "action" | "hold_delete" | "leave_action";
          has_design?: boolean;
          is_left?: boolean;
          left_to_note?: string | null;
          status?: "active" | "completed" | "deleted" | "released";
          position?: Json | null;
          check_items?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "hobbits_project_id_fkey";
            columns: ["project_id"];
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      designs: {
        Row: {
          id: string;
          hobbit_id: string;
          title: string;
          description: string | null;
          items: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          hobbit_id: string;
          title: string;
          description?: string | null;
          items?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          items?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "designs_hobbit_id_fkey";
            columns: ["hobbit_id"];
            referencedRelation: "hobbits";
            referencedColumns: ["id"];
          },
        ];
      };
      novels: {
        Row: {
          id: string;
          hobbit_id: string;
          design_id: string | null;
          label: "学んだ" | "挑戦" | "リトライ" | "分析" | "達成" | "感謝";
          note: string | null;
          content: string | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          hobbit_id: string;
          design_id?: string | null;
          label: "学んだ" | "挑戦" | "リトライ" | "分析" | "達成" | "感謝";
          note?: string | null;
          content?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          label?: "学んだ" | "挑戦" | "リトライ" | "分析" | "達成" | "感謝";
          note?: string | null;
          content?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "novels_hobbit_id_fkey";
            columns: ["hobbit_id"];
            referencedRelation: "hobbits";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "novels_design_id_fkey";
            columns: ["design_id"];
            referencedRelation: "designs";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
