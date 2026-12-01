import type { Metadata } from "next";
import { getStory } from "@/lib/story";
import Article from "../article";

export const metadata: Metadata = {
  title: "Dreamwidth HTML & CSS: what actually works, and why",
  description: "Notes from building an advanced pure-CSS journal layout on Dreamwidth, checked against Dreamwidth's own source code.",
};

export default async function Page() {
  return <Article story={await getStory("dreamwidth-html-css.md")} />;
}
