import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-API-Key",
};

const API_KEY = Deno.env.get("AUTOMATION_API_KEY") || "your-secure-api-key-change-this";
const REBUILD_SECRET = Deno.env.get("REBUILD_SECRET") || "your-secret-key-change-this";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;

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

    if (req.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Method not allowed. Use POST." }),
        {
          status: 405,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const body = await req.json();

    if (!body.uuid) {
      return new Response(
        JSON.stringify({ error: "Missing required field: uuid" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(SUPABASE_URL, supabaseServiceKey);

    const updateData: any = {
      status: "Published",
      updated_at: new Date().toISOString(),
    };

    const { data: article, error: fetchError } = await supabase
      .from("blog_articles")
      .select("published_date")
      .eq("uuid", body.uuid)
      .maybeSingle();

    if (fetchError) {
      console.error("Database fetch error:", fetchError);
      return new Response(
        JSON.stringify({ error: "Failed to fetch article", details: fetchError.message }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    if (!article) {
      return new Response(
        JSON.stringify({ error: "Article not found with provided uuid" }),
        {
          status: 404,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    if (!article.published_date) {
      updateData.published_date = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from("blog_articles")
      .update(updateData)
      .eq("uuid", body.uuid)
      .select()
      .maybeSingle();

    if (error) {
      console.error("Database update error:", error);
      return new Response(
        JSON.stringify({ error: "Database update failed", details: error.message }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    let rebuildResponse;
    try {
      const rebuildUrl = `${SUPABASE_URL}/functions/v1/rebuild-blog`;
      rebuildResponse = await fetch(rebuildUrl, {
        method: "POST",
        headers: {
          "X-Rebuild-Secret": REBUILD_SECRET,
          "Content-Type": "application/json",
        },
      });

      if (!rebuildResponse.ok) {
        console.error("Rebuild trigger failed:", await rebuildResponse.text());
      }
    } catch (rebuildError) {
      console.error("Error triggering rebuild:", rebuildError);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Article published and rebuild triggered",
        data,
        rebuild_triggered: rebuildResponse?.ok || false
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
    console.error("Error in publish-and-rebuild function:", error);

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