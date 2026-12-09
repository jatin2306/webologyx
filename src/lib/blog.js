import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export { blogCategories } from "@/data/blogPosts";

const categoryLabelMap = {
  ai: "AI and automation",
  web: "Web development",
  mobile: "Mobile apps",
  seo: "SEO and marketing",
};

const coverByCategory = {
  ai: { cover: "blue", coverIcon: "chat" },
  web: { cover: "navy", coverIcon: "bars" },
  mobile: { cover: "violet", coverIcon: "phone" },
  seo: { cover: "teal", coverIcon: "search" },
};

function ensureBlogDir() {
  if (!fs.existsSync(BLOG_DIR)) {
    fs.mkdirSync(BLOG_DIR, { recursive: true });
  }
}

function formatDateLabel(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return String(dateValue || "");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function toIsoDate(dateValue) {
  if (!dateValue) return "";
  if (dateValue instanceof Date) {
    return dateValue.toISOString().slice(0, 10);
  }
  const raw = String(dateValue).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toISOString().slice(0, 10);
}

function estimateReadMins(text) {
  const words = String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function normalizeTags(tags) {
  if (!tags) return [];
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }
  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function normalizeKeywords(keywords, tags) {
  const fromKeywords = Array.isArray(keywords)
    ? keywords
    : String(keywords || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
  return [...new Set([...fromKeywords, ...normalizeTags(tags)])];
}

function slugFromFilename(filename) {
  return filename.replace(/\.md$/i, "");
}

function normalizeImagePath(value) {
  if (value == null) return "";
  const raw = String(value).trim();
  if (!raw || raw === "undefined" || raw === "null" || raw === "false") {
    return "";
  }
  // Only allow local public paths or absolute https URLs.
  if (/^https?:\/\//i.test(raw)) return raw;
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  if (
    withSlash.startsWith("/images/") ||
    withSlash.startsWith("/blog/") ||
    /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(withSlash)
  ) {
    return withSlash;
  }
  return "";
}

function parsePostFile(filename) {
  const fullPath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const slug = String(data.slug || slugFromFilename(filename)).trim();
  const category = String(data.category || "web").trim();
  const theme = coverByCategory[category] || coverByCategory.web;
  const bodyMarkdown = content.trim();
  const bodyHtml = marked.parse(bodyMarkdown, { async: false });
  const plainText = bodyMarkdown.replace(/[#>*_`\[\]()!-]/g, " ");
  const date = toIsoDate(data.date);
  const tags = normalizeTags(data.tags);
  const keywords = normalizeKeywords(data.seo_keywords || data.keywords, tags);
  const draft =
    data.draft === true ||
    data.draft === "true" ||
    data.draft === "yes" ||
    data.draft === 1;
  const featuredImage = normalizeImagePath(
    data.featured_image || data.image || ""
  );

  return {
    slug,
    title: String(data.title || slug).trim(),
    excerpt: String(data.excerpt || "").trim(),
    category,
    categoryLabel:
      data.category_label || categoryLabelMap[category] || category,
    date,
    dateLabel: formatDateLabel(date),
    dateModified: toIsoDate(data.updated || data.date_modified || date),
    author: String(data.author || "Webologyx Technologies").trim(),
    featured:
      data.featured === true ||
      data.featured === "true" ||
      data.featured === "yes" ||
      data.featured === 1,
    draft,
    published: !draft,
    cover: String(data.cover || theme.cover),
    coverIcon: String(data.cover_icon || data.coverIcon || theme.coverIcon),
    featuredImage,
    tags,
    keywords,
    seoTitle: String(data.seo_title || data.title || "").trim(),
    seoDescription: String(data.seo_description || data.excerpt || "").trim(),
    bodyMarkdown,
    bodyHtml,
    body: bodyMarkdown
      .split(/\n\s*\n/)
      .map((block) => block.replace(/\n/g, " ").trim())
      .filter(Boolean),
    readMins: Number(data.read_mins) || estimateReadMins(plainText),
    filename,
  };
}

function listMarkdownFiles() {
  ensureBlogDir();
  return fs
    .readdirSync(BLOG_DIR)
    .filter((name) => name.toLowerCase().endsWith(".md"))
    .sort();
}

/** All posts including drafts (CMS / preview helpers). */
export function getAllBlogPosts({ includeDrafts = false } = {}) {
  const posts = listMarkdownFiles()
    .map((filename) => {
      try {
        return parsePostFile(filename);
      } catch (error) {
        console.warn(`[blog] Skipping ${filename}:`, error.message);
        return null;
      }
    })
    .filter(Boolean)
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return posts;
}

export function getBlogPosts() {
  return getAllBlogPosts({ includeDrafts: false });
}

export function getBlogPost(slug) {
  return getBlogPosts().find((post) => post.slug === slug) || null;
}

export function getBlogSlugs() {
  return getBlogPosts().map((post) => post.slug);
}

export function getFeaturedPost() {
  const posts = getBlogPosts();
  return posts.find((post) => post.featured) || posts[0] || null;
}

export function getGridPosts() {
  const featured = getFeaturedPost();
  return getBlogPosts().filter((post) => !featured || post.slug !== featured.slug);
}

export function getRelatedPosts(post, limit = 2) {
  const posts = getBlogPosts().filter((item) => item.slug !== post.slug);
  const sameCategory = posts.filter((item) => item.category === post.category);
  return (sameCategory.length > 0 ? sameCategory : posts).slice(0, limit);
}

/** Lightweight shapes safe to pass into client components. */
export function toClientPost(post) {
  if (!post) return null;
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    categoryLabel: post.categoryLabel,
    date: post.date,
    dateLabel: post.dateLabel,
    dateModified: post.dateModified,
    author: post.author,
    featured: post.featured,
    cover: post.cover,
    coverIcon: post.coverIcon,
    featuredImage: post.featuredImage,
    tags: post.tags,
    keywords: post.keywords,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    readMins: post.readMins,
    bodyHtml: post.bodyHtml,
    body: post.body,
  };
}

export function getClientBlogPosts() {
  return getBlogPosts().map((post) => {
    const client = toClientPost(post);
    return {
      slug: client.slug,
      title: client.title,
      excerpt: client.excerpt,
      category: client.category,
      categoryLabel: client.categoryLabel,
      date: client.date,
      dateLabel: client.dateLabel,
      author: client.author,
      featured: client.featured,
      cover: client.cover,
      coverIcon: client.coverIcon,
      featuredImage: client.featuredImage,
      tags: client.tags,
      keywords: client.keywords,
      readMins: client.readMins,
    };
  });
}
