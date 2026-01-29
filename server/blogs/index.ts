"use server";

import { supabaseBrowser } from "@/lib/supabase/client";
import {
  createClient,
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
import { BlogResponse } from "@/types";
import { SupabaseClient } from "@supabase/supabase-js";

export const getFeatureBlogs = async () => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_articles")
    .select("uuid, title, published_url, published_date, categories")
    .eq("status", "published")
    .order("published_date", { ascending: false })
    .limit(4);

  if (error) {
    return { success: false, data: null, message: error.message };
  }

  return { success: true, data: data, message: "Agents Fetched Successfully" };
};

export const getBlogBySlug = async (slug: string) => {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("blog_articles")
    .select(`*, authors(*)`)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    return { success: false, data: null, message: error.message };
  }

  return { success: true, data: data, message: "Blog Fetched Successfully" };
};

const ARTICLES_PER_PAGE = 10;

export const getBlogArticles = async (
  page: number = 1,
  category?: string
): Promise<BlogResponse> => {
  const supabase = await createSupabaseServerClient();

  const limit = ARTICLES_PER_PAGE;
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  const cat = category?.split("-").join(" ").replace("and", "&");
  try {
    const { data, error } = await supabase.rpc(
      "get_blog_articles_by_category_paginated",
      {
        category_query: category ? decodeURIComponent(cat!) : "",
        match_limit: limit,
        match_offset: offset,
      }
    );

    if (error) {
      console.error("Supabase Error:", error);
      return {
        success: false,
        data: [],
        totalPages: 0,
        currentPage: page,
        totalCount: 0,
        message: error.message,
      };
    }

    const rows = (data as any[]) ?? [];

    const totalCount = rows.length > 0 ? Number(rows[0].total_count) : 0;

    const totalPages = Math.ceil(totalCount / ARTICLES_PER_PAGE);

    return {
      success: true,
      data: rows.map(({ total_count, ...rest }) => rest), // remove helper field
      totalPages,
      currentPage: page,
      totalCount,
    };
  } catch (err: any) {
    return {
      success: false,
      data: [],
      totalPages: 0,
      currentPage: page,
      totalCount: 0,
      message: err.message,
    };
  }
};

export const getBlogSlugs = async ({
  supabase,
}: {
  supabase?: SupabaseClient;
}) => {
  try {
    const sp = supabase ? supabase : await createSupabaseServerClient();
    const { data, error } = await sp
      .from("blog_articles")
      .select("slug, updated_at")
      .eq("status", "published")
      .order("published_date", { ascending: false });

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

export const getBlogCategories = async () => {
  const supabase = await createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("categories")
    .select("catid ,category_name,category_slug")
    .order("category_name", { ascending: true });

  if (error) {
    return {
      data: null,
      success: false,
    };
  }

  return { data: data, success: true };
};
