import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";

// GFM for tables; sanitize: false so raw HTML in the content (figures, <video>) renders. The content is her own.
export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(gfm).use(html, { sanitize: false }).process(markdown);
  return result.toString();
}
