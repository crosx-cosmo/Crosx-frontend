/** Public SEO origin is separate from authentication redirect configuration. */
export const SEO_ORIGIN = "https://www.crosx.in";

export const publicUrl = (path: string) => `${SEO_ORIGIN}${path}`;

export function publicHead(title: string, description: string, path: string) {
  const url = publicUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}