import { PAAItem } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getPaas = (paaData: string | PAAItem[] | null): PAAItem[] => {
  if (!paaData) return [];
  if (Array.isArray(paaData)) return paaData as PAAItem[];
  if (typeof paaData === "string") {
    try {
      const parsed = JSON.parse(paaData);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Failed to parse paa_questions JSON string:", e);
      return [];
    }
  }
  return [];
};
