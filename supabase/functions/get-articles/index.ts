import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-API-Key",
};

const API_KEY = Deno.env.get("AUTOMATION_API_KEY") || "your-secure-api-key-change-this";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const apiKey = req.headers.get("X-API-Key") || req.headers.get("Authorization")?.replace("Bearer ", "");

    if (!apiKey || apiKey !== API_KEY) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: Invalid or missing API key" }),
        {
          status: 401,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const url = new URL(req.url);
    const status = url.searchParams.get("status");
    const limit = parseInt(url.searchParams.get("limit") || "50");
    const offset = parseInt(url.searchParams.get("offset") || "0");
    const sortBy = url.searchParams.get("sort_by") || "created_at";
    const sortOrder = url.searchParams.get("sort_order")?.toUpperCase() === "DESC" ? "DESC" : "ASC";
    const slug = url.searchParams.get("slug");
    const cmsid = url.searchParams.get("cmsid");
    const uuid = url.searchParams.get("uuid");
    const primaryKeyword = url.searchParams.get("primary_keyword");

    const validSortColumns = [
      "uuid", "slug", "title", "status", "priority", 
      "created_at", "updated_at", "published_date", "cmsid", "primary_keyword"
    ];
    const sortColumn = validSortColumns.includes(sortBy.toLowerCase()) ? sortBy.toLowerCase() : "created_at";

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let query = supabase
      .from("blog_articles")
      .select("*", { count: "exact" });

    if (status) {
      query = query.eq("status", status);
    }
    if (slug) {
      query = query.eq("slug", slug);
    }
    if (cmsid) {
      query = query.eq("cmsid", cmsid);
    }
    if (uuid) {
      query = query.eq("uuid", uuid);
    }
    if (primaryKeyword) {
      query = query.eq("primary_keyword", primaryKeyword);
    }

    query = query.order(sortColumn, { ascending: sortOrder === "ASC" });
    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) {
      console.error("Database error:", error);
      return new Response(
        JSON.stringify({ error: "Database query failed", details: error.message }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: data || [],
        pagination: {
          limit,
          offset,
          total: count || 0,
          returned: data?.length || 0
        }
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error in get-articles function:", error);

    return new Response(
      JSON.stringify({ 
        error: "Internal server error", 
        message: error instanceof Error ? error.message : "Unknown error" 
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});