import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AgentsCarouselClient() {
  const supabase = await createSupabaseServerClient();
  const { data: agents, error } = await supabase
    .from("agents")
    .select("id, title, slug, tagline, short_description")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(10);
  if (error) {
    return <div>{error.message}</div>;
  }
  if (agents.length === 0) return null;
  const buttonBaseClass =
    "absolute top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-linear-to-br from-brand-primary to-brand-secondary rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 transition-all duration-300 shadow-lg shadow-brand-primary/50 border-0 text-black";
  return (
    <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
      <div className="absolute inset-0 opacity-20">
        <div className="grid-pattern"></div>
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Explore Our{" "}
            <span className="gradient-text-cyan-green">AI Agents</span>
          </h2>
          <p className="text-xl text-gray-400">
            Discover the perfect digital workforce for your business
          </p>
        </div>

        <div className="px-12 relative">
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-6 py-4">
              {agents.map((agent) => (
                <CarouselItem
                  key={agent.id}
                  className="pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/5"
                >
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="block h-full p-6 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/60 transition-all duration-300 glow-cyan hover:scale-[1.02] group"
                  >
                    <div className="mb-4 h-full flex flex-col">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text-cyan-green transition-all">
                        {agent.title}
                      </h3>
                      <p className="text-brand-secondary text-sm font-semibold mb-3">
                        {agent.tagline}
                      </p>
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4 flex-grow">
                        {agent.short_description}
                      </p>

                      <div className="flex items-center gap-2 text-brand-primary font-semibold text-sm group-hover:gap-3 transition-all mt-auto">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              className={`${buttonBaseClass} left-0 z-10 -translate-x-4 cursor-pointer`}
              variant="ghost" // Use ghost to remove default borders so our custom classes take over
            >
              <ChevronLeft className="w-6 h-6 text-black" />
            </CarouselPrevious>

            <CarouselNext
              className={`${buttonBaseClass} z-10 right-0 translate-x-4 cursor-pointer`}
              variant="ghost"
            >
              <ChevronRight className="w-6 h-6 text-black" />
            </CarouselNext>
          </Carousel>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/agents"
            className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105 glow-button"
          >
            View All AI Agents
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
