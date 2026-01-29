import { getBlogCategories } from "@/server/blogs";
import BlogsSearch from "./blogs-search-bar";

import Link from "next/link";
import { cn } from "@/lib/utils";

const BlogSearchSec = async ({ category: cat }: { category?: string }) => {
  const { data } = await getBlogCategories();

  return (
    <div className="flex flex-col flex-wrap gap-10 w-full max-w-4xl">
      <BlogsSearch />
      <div className="flex flex-wrap  justify-center items-center gap-4 ">
        <Link
          href={"/blog"}
          className="px-3 py-1 border border-white rounded-full text-white"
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
                  "px-3 py-1 border border-white rounded-full text-white",
                  categorySlug === cat && "bg-white text-black"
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
