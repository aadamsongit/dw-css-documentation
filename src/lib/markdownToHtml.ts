import { remark } from "remark";
import html from "remark-html";

// sanitize: false so raw HTML in the story (figures, <video>) renders. The content is her own.
export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(html, { sanitize: false }).process(markdown);
  return result.toString();
}
