import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") ?? "";
  const offset = Number(searchParams.get("offset") ?? 0);
  const limit = Number(searchParams.get("limit") ?? 10);

  const supabase = await createSupabaseServerClient();

  console.log("[TRIGRAM] search", search);

  const { data: results, error } = await supabase.rpc(
    "search_blog_articles_trigram",
    {
      search_query: search.toLowerCase(),
      match_limit: limit,
      match_offset: offset,
    }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(results ?? []);
}
