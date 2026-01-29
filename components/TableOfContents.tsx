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
      acc[item.id || ""] = false; // Set to true to start open, or false to start closed
    }
    return acc;
  }, {} as Record<string, boolean>);
};

export default function TableOfContents({ outline }: TableOfContentsProps) {
  const items = outline || [];
  // State to track the currently active heading (for scrolling)
  const [activeId, setActiveId] = useState<string>("");
  // NEW STATE: Tracks which H2 section IDs are currently expanded
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    getInitialOpenState(outline || [])
  );

  // Function to toggle the expanded state of an H2 section
  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // --- Scroll Tracking Effect (No Change) ---
  useEffect(() => {
    const handleScroll = () => {
      // Flatten the items array to get all heading IDs for scroll tracking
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
      // Ensure the section is open when scrolled to
      if (items.find((item) => item.id === id)) {
        setOpenSections((prev) => ({ ...prev, [id]: true }));
      }
    }
  };

  if (items.length === 0) return null;

  // --- Helper Component for Rendering H3s ---
  const renderSubsections = (subsections: OutlineItemType[]) => {
    if (!subsections || subsections.length === 0) return null;
    return (
      <ul className="space-y-3 mt-3 border-l border-gray-600/50 pl-3">
        {subsections.map((subItem) => (
          <li key={subItem.id}>
            <button
              onClick={() => scrollToSection(subItem.id)}
              className={`cursor-pointer text-left w-full text-sm transition-colors ${
                activeId === subItem.id
                  ? "text-brand-secondary font-semibold" // Highlight H3s differently if needed
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {subItem.title}
            </button>
          </li>
        ))}
      </ul>
    );
  };

  // --- Main Render ---
  return (
    <aside className="hidden lg:block sticky top-24 --w-64 h-fit">
      <div className="p-6 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30">
        <div className="flex items-center gap-3 mb-6">
          <List className="w-5 h-5 text-brand-primary" />
          <h3 className="text-lg font-bold text-white">Table of Contents</h3>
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
                    {/* Toggle Button for H2s with subsections */}
                    {isH2 && hasSubsections ? (
                      <button
                        onClick={() => toggleSection(item.id)}
                        className="mr-2 mt-1 text-gray-400 hover:text-white transition-colors"
                      >
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    ) : (
                      <div className="w-6 h-4"></div> // Spacer for alignment
                    )}

                    {/* Main Section Link */}
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`cursor-pointer text-left w-full transition-colors leading-tight ${
                        activeId === item.id
                          ? "text-brand-primary font-bold"
                          : "text-gray-200 hover:text-white font-semibold"
                      } ${isH2 ? "text-base" : "text-sm"}`}
                    >
                      {item.title}
                    </button>
                  </div>

                  {/* Render Subsections if open and they exist */}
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
