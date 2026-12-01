import fs from "fs";
import path from "path";
import matter from "gray-matter";
import markdownToHtml from "./markdownToHtml";

export type Chapter = { id: string; title: string };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// The whole writeup lives in content/story.md. Every "## " heading becomes a chapter.
export async function getStory(file = "story.md") {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
  const { data, content } = matter(raw);
  const chapters: Chapter[] = [...content.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slug(m[1].replace(/[*_`]/g, "")), title: m[1].replace(/^\d+\.\s*/, "").replace(/[*_`]/g, "").trim() }));
  let html = await markdownToHtml(content);
  html = html.replace(/<h2>(.+?)<\/h2>/g, (_, t) => `<h2 id="${slug(t.replace(/<[^>]+>/g, ""))}">${t}</h2>`);
  return { title: data.title as string, subtitle: data.subtitle as string, date: data.date as string, chapters, html };
}
