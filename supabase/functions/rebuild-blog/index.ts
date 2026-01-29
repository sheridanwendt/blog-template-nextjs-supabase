import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-Rebuild-Secret",
};

const REBUILD_SECRET = Deno.env.get("REBUILD_SECRET") || "WX2fA49UP#amZrG@k5L#p0us";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const secret = req.headers.get("X-Rebuild-Secret");

    if (!secret || secret !== REBUILD_SECRET) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: Invalid or missing rebuild secret" }),
        {
          status: 401,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const data = {
      success: true,
      message: "Blog rebuild triggered successfully",
      timestamp: new Date().toISOString(),
      note: "This is a placeholder. In a production SSG setup, this would trigger your build pipeline (e.g., Vercel, Netlify, GitHub Actions).",
    };

    return new Response(
      JSON.stringify(data),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error in rebuild-blog function:", error);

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