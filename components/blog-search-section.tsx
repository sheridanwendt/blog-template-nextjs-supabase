import { getBlogCategories } from "@/server/blogs";
import BlogsSearch from "./blogs-search-bar";

import Link from "next/link";
import { cn } from "@/lib/utils";

const BlogSearchSec = async ({ category: cat }: { category?: string }) => {
  const { data } = await getBlogCategories();

  return (
    <div className="flex flex-col flex-wrap gap-6 w-full max-w-4xl">
      <BlogsSearch />
      <div className="flex flex-wrap justify-center items-center gap-3">
        <Link
          href={"/blog"}
          className={cn(
            "px-4 py-2 border border-gray-300 rounded-full text-brand-text-secondary hover:border-brand-primary hover:text-brand-primary transition-colors",
            !cat && "bg-brand-primary text-white border-brand-primary"
          )}
        >
          All
        </Link>
        {data &&
          data?.map(({ category_name }, index) => {
            const categorySlug = category_name!
              .split(" ")
              .join("-")
              .replace("&", "and");
            return (
              <Link
                key={index}
                href={`/blog?category=${categorySlug}`}
                className={cn(
                  "px-4 py-2 border border-gray-300 rounded-full text-brand-text-secondary hover:border-brand-primary hover:text-brand-primary transition-colors",
                  categorySlug === cat && "bg-brand-primary text-white border-brand-primary"
                )}
              >
                {category_name}
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default BlogSearchSec;
