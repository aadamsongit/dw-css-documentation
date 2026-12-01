import type { Metadata } from "next";
import { getStory } from "@/lib/story";
import Article from "./article";

export const metadata: Metadata = {
  title: "Dreamwidth HTML & CSS: what actually works, and why",
  description: "What works in Dreamwidth's Custom CSS and in HTML posts and modules, and why. Checked against Dreamwidth's source code.",
};

export default async function Home() {
  return <Article story={await getStory("docs.md")} />;
}
