import { getStory } from "@/lib/story";
import Article from "./article";

export default async function Home() {
  return <Article story={await getStory()} />;
}
