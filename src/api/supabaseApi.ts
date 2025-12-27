import type { Design, Hobbit, HobbitCheckItem, Novel, Project } from "@/types";
import { toast } from "sonner";
import { supabase } from "./supabase";

// ============================================
// Hobbit Types & Mappers
// ============================================

export type DbHobbit = {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  area: "design" | "action" | "hold_delete" | "leave_action";
  has_design: boolean;
  is_left: boolean;
  left_to_note: string | null;
  status: "active" | "completed" | "deleted" | "released";
  position: { x: number; y: number } | null;
  check_items: HobbitCheckItem[] | null;
  created_at: string;
  updated_at: string;
};

export const mapDbToHobbit = (row: DbHobbit): Hobbit => ({
  id: row.id,
  projectId: row.project_id,
  title: row.title,
  description: row.description ?? undefined,
  area: row.area,
  hasDesign: row.has_design,
  isLeft: row.is_left,
  leftToNote: row.left_to_note ?? undefined,
  status: row.status,
  position: row.position ?? undefined,
  checkItems: row.check_items ?? undefined,
  createdAt: new Date(row.created_at).getTime(),
  updatedAt: new Date(row.updated_at).getTime(),
});

export const mapHobbitToDbInsert = (hobbit: Hobbit) => ({
  id: hobbit.id,
  project_id: hobbit.projectId,
  title: hobbit.title,
  description: hobbit.description ?? null,
  area: hobbit.area,
  has_design: hobbit.hasDesign,
  is_left: hobbit.isLeft,
  left_to_note: hobbit.leftToNote ?? null,
  status: hobbit.status,
  position: hobbit.position ?? null,
  check_items: JSON.parse(JSON.stringify(hobbit.checkItems ?? [])),
});

export const mapHobbitToDbUpdate = (updates: Partial<Hobbit>) => {
  const dbUpdates: Record<string, unknown> = {};
  if (updates.title !== undefined) dbUpdates.title = updates.title;
  if (updates.description !== undefined)
    dbUpdates.description = updates.description ?? null;
  if (updates.area !== undefined) dbUpdates.area = updates.area;
  if (updates.hasDesign !== undefined) dbUpdates.has_design = updates.hasDesign;
  if (updates.isLeft !== undefined) dbUpdates.is_left = updates.isLeft;
  if (updates.leftToNote !== undefined)
    dbUpdates.left_to_note = updates.leftToNote ?? null;
  if (updates.status !== undefined) dbUpdates.status = updates.status;
  if (updates.position !== undefined)
    dbUpdates.position = updates.position ?? null;
  if (updates.checkItems !== undefined)
    dbUpdates.check_items = updates.checkItems ?? [];
  return dbUpdates;
};

// ============================================
// Hobbit API
// ============================================

export const hobbitApi = {
  async fetchByProjectId(projectId: string) {
    const { data, error } = await supabase
      .from("hobbits")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("タスクの取得に失敗しました");
      return null;
    }
    return (data as DbHobbit[]).map(mapDbToHobbit);
  },

  async create(hobbit: Hobbit) {
    const { data, error } = await supabase
      .from("hobbits")
      .insert(mapHobbitToDbInsert(hobbit))
      .select()
      .single();

    if (error) {
      console.error("Hobbit create error:", error);
      toast.error("タスクの作成に失敗しました");
      return null;
    }
    return mapDbToHobbit(data as DbHobbit);
  },

  async update(id: string, updates: Partial<Hobbit>) {
    const { error } = await supabase
      .from("hobbits")
      .update(mapHobbitToDbUpdate(updates))
      .eq("id", id);

    if (error) {
      toast.error("タスクの更新に失敗しました");
      return false;
    }
    return true;
  },

  async delete(id: string) {
    const { error } = await supabase.from("hobbits").delete().eq("id", id);

    if (error) {
      toast.error("タスクの削除に失敗しました");
      return false;
    }
    return true;
  },
};

// ============================================
// Project Types & Mappers
// ============================================

export type DbProject = {
  id: string;
  user_id: string;
  name: string;
  do: string;
  created_at: string;
  updated_at: string;
};

export const mapDbToProject = (row: DbProject): Project => ({
  id: row.id,
  name: row.name,
  do: row.do,
  createdAt: new Date(row.created_at).getTime(),
  updatedAt: new Date(row.updated_at).getTime(),
});

// ============================================
// Project API
// ============================================

export const projectApi = {
  async fetchByUserId(userId: string) {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("プロジェクトの取得に失敗しました");
      return null;
    }
    return (data as DbProject[]).map(mapDbToProject);
  },

  async create(userId: string, data: { name: string; do: string }) {
    const { data: dbData, error } = await supabase
      .from("projects")
      .insert({ user_id: userId, name: data.name, do: data.do })
      .select()
      .single();

    if (error) {
      toast.error("プロジェクトの作成に失敗しました");
      return null;
    }
    return mapDbToProject(dbData as DbProject);
  },

  async update(id: string, updates: Partial<Project>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.do !== undefined) dbUpdates.do = updates.do;

    const { error } = await supabase
      .from("projects")
      .update(dbUpdates)
      .eq("id", id);

    if (error) {
      toast.error("プロジェクトの更新に失敗しました");
      return false;
    }
    return true;
  },

  async delete(id: string) {
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      toast.error("プロジェクトの削除に失敗しました");
      return false;
    }
    return true;
  },
};

// ============================================
// Design Types & Mappers
// ============================================

export type DbDesign = {
  id: string;
  hobbit_id: string;
  title: string;
  description: string | null;
  items: unknown[];
  created_at: string;
  updated_at: string;
};

export const mapDbToDesign = (row: DbDesign): Design => ({
  id: row.id,
  hobbitId: row.hobbit_id,
  title: row.title,
  description: row.description ?? undefined,
  items: (row.items ?? []) as Design["items"],
  createdAt: new Date(row.created_at).getTime(),
  updatedAt: new Date(row.updated_at).getTime(),
});

// ============================================
// Design API
// ============================================

export const designApi = {
  async fetchByHobbitId(hobbitId: string) {
    const { data, error } = await supabase
      .from("designs")
      .select("*")
      .eq("hobbit_id", hobbitId)
      .order("created_at", { ascending: true });

    if (error) {
      toast.error("デザインの取得に失敗しました");
      return null;
    }
    return (data as DbDesign[]).map(mapDbToDesign);
  },

  async create(design: Design) {
    const { error } = await supabase.from("designs").insert({
      id: design.id,
      hobbit_id: design.hobbitId,
      title: design.title,
      description: design.description ?? null,
      items: JSON.parse(JSON.stringify(design.items)),
    });

    if (error) {
      toast.error("デザインの作成に失敗しました");
      return false;
    }
    return true;
  },

  async update(id: string, updates: Partial<Design>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.title !== undefined) dbUpdates.title = updates.title;
    if (updates.description !== undefined)
      dbUpdates.description = updates.description ?? null;
    if (updates.items !== undefined) dbUpdates.items = updates.items;

    const { error } = await supabase
      .from("designs")
      .update(dbUpdates)
      .eq("id", id);

    if (error) {
      toast.error("デザインの更新に失敗しました");
      return false;
    }
    return true;
  },

  async delete(id: string) {
    const { error } = await supabase.from("designs").delete().eq("id", id);

    if (error) {
      toast.error("デザインの削除に失敗しました");
      return false;
    }
    return true;
  },

  async deleteByHobbitId(hobbitId: string) {
    const { error } = await supabase
      .from("designs")
      .delete()
      .eq("hobbit_id", hobbitId);

    if (error) {
      console.error("Design delete error:", error);
      return false;
    }
    return true;
  },
};

// ============================================
// Novel Types & Mappers
// ============================================

export type DbNovel = {
  id: string;
  hobbit_id: string;
  design_id: string | null;
  label: string;
  note: string | null;
  content: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export const mapDbToNovel = (row: DbNovel): Novel => ({
  id: row.id,
  hobbitId: row.hobbit_id,
  designId: row.design_id ?? "",
  label: row.label as Novel["label"],
  note: row.note ?? undefined,
  content: row.content ?? undefined,
  isPublished: row.is_published,
  publishedAt: row.published_at
    ? new Date(row.published_at).getTime()
    : undefined,
  createdAt: new Date(row.created_at).getTime(),
  updatedAt: new Date(row.updated_at).getTime(),
});

// ============================================
// Novel API
// ============================================

export const novelApi = {
  async fetchByHobbitIds(hobbitIds: string[]) {
    if (hobbitIds.length === 0) return [];

    const { data, error } = await supabase
      .from("novels")
      .select("*")
      .in("hobbit_id", hobbitIds)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Novels fetch error:", error);
      toast.error("振り返りの取得に失敗しました");
      return null;
    }
    return (data as DbNovel[]).map(mapDbToNovel);
  },

  async create(novel: Novel) {
    console.log("[novelApi.create] Creating novel:", novel);
    const { error } = await supabase.from("novels").insert({
      id: novel.id,
      hobbit_id: novel.hobbitId,
      design_id: novel.designId || null,
      label: novel.label,
      note: novel.note ?? null,
      content: novel.content ?? null,
      is_published: novel.isPublished ?? false,
      published_at: novel.publishedAt
        ? new Date(novel.publishedAt).toISOString()
        : null,
    });

    if (error) {
      console.error("[novelApi.create] Error:", error);
      toast.error("振り返りの作成に失敗しました");
      return false;
    }
    return true;
  },

  async update(id: string, updates: Partial<Novel>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.label !== undefined) dbUpdates.label = updates.label;
    if (updates.note !== undefined) dbUpdates.note = updates.note ?? null;
    if (updates.content !== undefined)
      dbUpdates.content = updates.content ?? null;
    if (updates.isPublished !== undefined)
      dbUpdates.is_published = updates.isPublished;
    if (updates.publishedAt !== undefined)
      dbUpdates.published_at = updates.publishedAt
        ? new Date(updates.publishedAt).toISOString()
        : null;

    const { error } = await supabase
      .from("novels")
      .update(dbUpdates)
      .eq("id", id);

    if (error) {
      toast.error("振り返りの更新に失敗しました");
      return false;
    }
    return true;
  },

  async delete(id: string) {
    const { error } = await supabase.from("novels").delete().eq("id", id);

    if (error) {
      toast.error("振り返りの削除に失敗しました");
      return false;
    }
    return true;
  },
};

// ============================================
// User Types
// ============================================

export type UserProfile = {
  id: string;
  email: string;
  name: string;
};

// ============================================
// User API
// ============================================

export const userApi = {
  async fetch(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("User fetch error:", error);
      return null;
    }
    return data as UserProfile;
  },

  async create(userId: string, email: string, name: string): Promise<boolean> {
    const { error } = await supabase.from("users").insert({
      id: userId,
      email,
      name,
    });
    return !error;
  },

  async update(userId: string, updates: { name?: string }): Promise<void> {
    const { error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", userId);

    if (error) throw error;
  },
};
