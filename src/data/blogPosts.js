/**
 * Client-safe blog constants.
 * Post content is Markdown in content/blog/ — load via `@/lib/blog` on the server only.
 */

export const blogCategories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI and automation" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "seo", label: "SEO" },
];
