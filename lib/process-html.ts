// lib/processHtml.ts
import { OutlineItemType } from "@/types";
import * as cheerio from "cheerio";
import slugify from "slugify";

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

export function processHtml(html: string) {
  const $ = cheerio.load(html);
  const toc: TocItem[] = [];

  $("h1, h2, h3, h4").each((_, el) => {
    const tag = el.tagName.toLowerCase();
    const level = Number(tag.replace("h", ""));
    const text = $(el).text().trim();

    if (!text) return;

    const id = $(el).attr("id") || slugify(text, { lower: true, strict: true });

    $(el).attr("id", id);

    toc.push({ id, text, level });
  });

  return {
    html: $.html(),
    toc,
  };
}

// OUTLINE ARRAY STRUCTURE:
/*
[
    {
        "tag": "H2",
        "title": "Why AI Agents Are a Game-Changer for CRM Automation",
        "subsections": [
            {
                "tag": "H3",
                "title": "The growing complexity of B2B SaaS funnels"
            },
            {
                "tag": "H3",
                "title": "The rise of intelligent process automation in marketing"
            }
        ]
    }
]
*/

export function processOutline(outline: OutlineItemType[]) {
  const processNode = (node: OutlineItemType, level: number) => {
    const { id, tag, title, subsections } = node;
    // process subsections
    let processedSubsections: OutlineItemType[] = [];
    if (subsections) {
      processedSubsections = subsections?.map((subsection) => {
        return {
          tag: subsection.tag,
          title: subsection.title,
          id:
            subsection.id ||
            slugify(subsection.title, { lower: true, strict: true }),
          level: level + 1,
        };
      });
    }
    return {
      tag,
      title,
      level,
      subsections: processedSubsections || [],
      id: id || slugify(title, { lower: true, strict: true }),
    };
  };

  return outline?.map((node) => processNode(node, 2)) || [];
}
