import { supabase } from "@/api/supabase";
import { useSupabaseAuth } from "@/contexts/AuthContext";
import { Projector } from "lucide-react";
import { useEffect } from "react";
import { Navigate } from "react-router";
import { useProjects } from "./hooks/useProjects";

/**
 * ProjectRedirect - /projects へのアクセスを最初のプロジェクトにリダイレクト
 */
export function ProjectRedirect() {
  const { loading: authLoading, user } = useSupabaseAuth();
  const { projects, isLoading } = useProjects();

  // デバッグ: 直接Supabaseをテスト
  useEffect(() => {
    console.log("[DEBUG] useEffect running, user:", user?.id);
    if (user) {
      console.log("[DEBUG] Testing direct Supabase call...");
      supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id)
        .then(({ data, error }) => {
          console.log("[DEBUG] Direct Supabase result:", { data, error });
        });
    }
  }, [user]);

  console.log(
    "[ProjectRedirect] authLoading:",
    authLoading,
    "isLoading:",
    isLoading,
    "user:",
    user?.id
  );

  // 認証ローディング中またはデータローディング中
  if (authLoading || isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />
      </div>
    );
  }

  // プロジェクトがあれば最初のプロジェクトへリダイレクト
  if (projects.length > 0) {
    return <Navigate to={`/projects/${projects[0].id}`} replace />;
  }

  // プロジェクトがない場合は空の状態を表示
  return (
    <div className="mx-auto max-w-5xl p-12">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-blue-200/50 bg-gradient-to-r from-blue-100 to-blue-50 px-8 py-4 shadow-lg">
          <Projector className="h-6 w-6 text-blue-600" />
          <h2 className="text-blue-900">プロジェクト</h2>
        </div>
        <p className="tracking-wide text-gray-600">
          プロジェクトを作成して目標を管理しましょう
        </p>
      </div>

      <div className="rounded-3xl border-2 border-dashed border-blue-300 bg-gradient-to-br from-blue-50 to-white py-32 text-center">
        <Projector className="mx-auto mb-4 h-16 w-16" color="#60a5fa" />
        <p className="mb-2 tracking-wide text-gray-500">
          まだプロジェクトがありません
        </p>
        <p className="text-sm tracking-wide text-gray-400">
          右上の「新規作成」からプロジェクトを作成しましょう
        </p>
      </div>
    </div>
  );
}
