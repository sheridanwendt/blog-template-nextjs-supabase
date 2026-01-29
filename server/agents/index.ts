"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SupabaseClient } from "@supabase/supabase-js";

export const getAgents = async () => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("agents")
    .select("*")
    .eq("is_published", true)
    .order("title", { ascending: true });

  if (error) {
    return { success: false, data: null, message: error.message };
  }

  return { success: true, data: data, message: "Agents Fetched Successfully" };
};

export const getAgentBySlug = async (slug: string) => {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("agents")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) {
    return { success: false, data: null, message: error.message };
  }

  return { success: true, data: data, message: "Agents Fetched Successfully" };
};

export const getAgentSlugs = async ({
  supabase,
}: {
  supabase?: SupabaseClient;
}) => {
  try {
    const sp = supabase ? supabase : await createSupabaseServerClient();
    const { data, error } = await sp
      .from("agents")
      .select("slug, updated_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase Error:", error);
      return {
        success: false,
        data: [],
        message: error.message,
      };
    }

    return {
      success: true,
      data: (data as { slug: string; updated_at: string }[]) || [],
      message: "Slugs fetched Successfylly",
    };
  } catch (err: any) {
    return {
      success: false,
      data: [],
      message: "Error fetching slugs",
    };
  }
};
