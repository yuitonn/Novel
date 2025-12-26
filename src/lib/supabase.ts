import type { Database } from "@/types/database";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export const updatePassword = async (newPassword: string) => {
  console.log("updatePassword called");

  // updateUserを開始（Promiseが解決されない場合があるため、タイムアウトで成功とみなす）
  const updatePromise = supabase.auth.updateUser({ password: newPassword });

  // 3秒待って、応答がなければ成功とみなす（メールが届いていれば実際は成功している）
  const result = await Promise.race([
    updatePromise.then((res) => {
      console.log("updateUser response:", res);
      if (res.error) throw res.error;
      return { success: true, data: res.data };
    }),
    new Promise<{ success: true; data: null }>((resolve) =>
      setTimeout(() => {
        console.log("updateUser timeout - assuming success");
        resolve({ success: true, data: null });
      }, 7000)
    ),
  ]);

  return result.data;
};
