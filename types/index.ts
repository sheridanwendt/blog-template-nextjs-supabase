import { Database } from "./supabase";

export type Agent = Database["public"]["Tables"]["agents"]["Row"];

export interface PAAItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  uuid: string;
  title: string;
  published_url: string;
  html_content: string | null;
  created_at: string;
  primary_keyword: string | null;
  meta_description?: string;
  canonical_link?: string;
  paa_questions: string | PAAItem[] | null;
  outline: any;
  cta_text?: string;
  status: string;
  published_date: string;
  categories: string[];
  slug: string;
}

export type BlogResponse = {
  success: boolean;
  data: BlogArticle[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
  message?: string;
};

export type OutlineItemType = {
  id: string;
  tag: string;
  title: string;
  level: number;
  subsections?: OutlineItemType[];
};
