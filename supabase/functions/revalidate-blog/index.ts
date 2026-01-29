import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

interface WebhookPayload {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  record: Record<string, any> | null;
  old_record: Record<string, any> | null;
  schema: string;
}

serve(async (req) => {
  try {
    const payload: WebhookPayload = await req.json();
    const { type, record, old_record } = payload;

    const activeRecord = type === "DELETE" ? old_record : record;

    if (!activeRecord) {
      return new Response("No record found", { status: 200 });
    }

    const { slug, status } = activeRecord;

    if (!slug || status !== "published") {
      return new Response("Skipping revalidation", { status: 200 });
    }

    const paths = new Set<string>();

    paths.add(`/blog/${slug}`);

    paths.add("/blog");

    // If slug changed → revalidate old slug too
    if (type === "UPDATE" && old_record?.slug && old_record.slug !== slug) {
      paths.add(`/blog/${old_record.slug}`);
    }

    const appUrl = `https://advantage-ai-chi.vercel.app/api/revalidate`;

    for (const path of paths) {
      console.log(`Revalidating: ${path}`);

      const response = await fetch(appUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ path }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Failed for ${path}: ${text}`);
      }
    }

    return new Response(
      JSON.stringify({ success: true, paths: Array.from(paths) }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
});
