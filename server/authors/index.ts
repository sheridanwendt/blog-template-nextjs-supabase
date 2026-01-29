"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SupabaseClient } from "@supabase/supabase-js";

export const getAuthorBySlug = async (authorSlug: string) => {
  const supabase = await createSupabaseServerClient();

  const { data: author, error: authorError } = await supabase
    .from("authors")
    .select("*")
    .eq("author_slug", authorSlug)
    .maybeSingle();

  if (authorError) {
    return { success: false, data: null, message: authorError.message };
  }

  if (!author) {
    return { success: false, data: null, message: "Author not found" };
  }

  // Get articles by this author
  const { data: articles, error: articlesError } = await supabase
    .from("blog_articles")
    .select("uuid, title, slug, published_date, meta_description, image_url")
    .eq("author_id", author.uuid)
    .eq("status", "published")
    .order("published_date", { ascending: false });

  if (articlesError) {
    return {
      success: false,
      data: null,
      message: articlesError.message,
    };
  }

  return {
    success: true,
    data: {
      ...author,
      articles: articles || [],
    },
    message: "Author fetched successfully",
  };
};

export const getAuthorSlugs = async ({
  supabase,
}: {
  supabase?: SupabaseClient;
}) => {
  try {
    const sp = supabase ? supabase : await createSupabaseServerClient();
    const { data, error } = await sp
      .from("authors")
      .select("author_slug")
      .not("author_slug", "is", null);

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
      data: (data as { author_slug: string }[]) || [],
      message: "Author slugs fetched successfully",
    };
  } catch (err: any) {
    return {
      success: false,
      data: [],
      message: "Error fetching author slugs",
    };
  }
};
