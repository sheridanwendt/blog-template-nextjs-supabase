"use client";
import { useEffect, useState } from "react";
import { List, ChevronDown, ChevronRight } from "lucide-react";
import { OutlineItemType } from "@/types";

interface TableOfContentsProps {
  outline?: OutlineItemType[];
}

// Initialize all top-level sections (H2s) to be open by default on load
const getInitialOpenState = (outline: OutlineItemType[]) => {
  return outline.reduce((acc, item) => {
    if (item.level === 2) {
      acc[item.id || ""] = false;
    }
    return acc;
  }, {} as Record<string, boolean>);
};

export default function TableOfContents({ outline }: TableOfContentsProps) {
  const items = outline || [];
  const [activeId, setActiveId] = useState<string>("");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    getInitialOpenState(outline || [])
  );

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const allHeadings = items.flatMap((item) => [
        { id: item.id, element: document.getElementById(item.id) },
        ...(item.subsections || []).map((sub) => ({
          id: sub.id,
          element: document.getElementById(sub.id),
        })),
      ]);

      const visibleHeadings = allHeadings
        .filter((h) => h.element)
        .map((h) => ({
          id: h.id,
          top: h.element!.getBoundingClientRect().top,
        }))
        .filter((h) => h.top < window.innerHeight / 2);

      if (visibleHeadings.length > 0) {
        const closest = visibleHeadings.reduce((prev, curr) =>
          Math.abs(curr.top) < Math.abs(prev.top) ? curr : prev
        );
        setActiveId(closest.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
      if (items.find((item) => item.id === id)) {
        setOpenSections((prev) => ({ ...prev, [id]: true }));
      }
    }
  };

  if (items.length === 0) return null;

  const renderSubsections = (subsections: OutlineItemType[]) => {
    if (!subsections || subsections.length === 0) return null;
    return (
      <ul className="space-y-3 mt-3 border-l border-gray-300 pl-3">
        {subsections.map((subItem) => (
          <li key={subItem.id}>
            <button
              onClick={() => scrollToSection(subItem.id)}
              className={`cursor-pointer text-left w-full text-sm transition-colors ${
                activeId === subItem.id
                  ? "text-brand-primary font-semibold"
                  : "text-brand-text-secondary hover:text-brand-primary"
              }`}
            >
              {subItem.title}
            </button>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <aside className="hidden lg:block sticky top-24 h-fit">
      <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <List className="w-5 h-5 text-brand-primary" />
          <h3 className="text-lg font-bold text-brand-secondary">Table of Contents</h3>
        </div>
        <nav>
          <ul className="space-y-4">
            {items.map((item) => {
              const isOpen = openSections[item.id];
              const isH2 = item.level === 2;
              const hasSubsections =
                item.subsections && item.subsections.length > 0;

              return (
                <li key={item.id} className="pt-1">
                  <div className="flex items-start">
                    {isH2 && hasSubsections ? (
                      <button
                        onClick={() => toggleSection(item.id)}
                        className="mr-2 mt-1 text-brand-text-secondary hover:text-brand-primary transition-colors"
                      >
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    ) : (
                      <div className="w-6 h-4"></div>
                    )}

                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`cursor-pointer text-left w-full transition-colors leading-tight ${
                        activeId === item.id
                          ? "text-brand-primary font-bold"
                          : "text-brand-secondary hover:text-brand-primary font-semibold"
                      } ${isH2 ? "text-base" : "text-sm"}`}
                    >
                      {item.title}
                    </button>
                  </div>

                  {isH2 &&
                    hasSubsections &&
                    isOpen &&
                    renderSubsections(item.subsections || [])}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
