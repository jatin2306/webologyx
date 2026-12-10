import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { careersHiringEmail } from "@/data/careersPage";

const JOBS_DIR = path.join(process.cwd(), "content", "jobs");

const departmentLabelMap = {
  engineering: "Engineering",
  growth: "Growth",
  sales: "Sales",
  design: "Design",
  operations: "Operations",
};

function ensureJobsDir() {
  if (!fs.existsSync(JOBS_DIR)) {
    fs.mkdirSync(JOBS_DIR, { recursive: true });
  }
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

function formatDateLabel(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return String(dateValue || "");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function slugFromFilename(filename) {
  return filename.replace(/\.md$/i, "");
}

function normalizeKeywords(keywords) {
  if (!keywords) return [];
  if (Array.isArray(keywords)) {
    return keywords.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(keywords)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseJobFile(filename) {
  const fullPath = path.join(JOBS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const slug = String(data.slug || slugFromFilename(filename)).trim();
  const department = String(data.department || "engineering").trim();
  const bodyMarkdown = content.trim();
  const bodyHtml = marked.parse(bodyMarkdown, { async: false });
  const date = toIsoDate(data.date || data.posted);
  const draft =
    data.draft === true ||
    data.draft === "true" ||
    data.draft === "yes" ||
    data.draft === 1;
  const employmentType = String(data.employment_type || "FULL_TIME")
    .trim()
    .toUpperCase();

  return {
    slug,
    title: String(data.title || slug).trim(),
    excerpt: String(data.excerpt || data.summary || "").trim(),
    team: String(data.team || departmentLabelMap[department] || department).trim(),
    department,
    departmentLabel:
      data.department_label ||
      departmentLabelMap[department] ||
      department,
    location: String(
      data.location || "Noida (hybrid) · Remote-friendly India"
    ).trim(),
    employmentType,
    typeLabel:
      data.type_label ||
      (employmentType === "FULL_TIME"
        ? "Full-time"
        : employmentType === "PART_TIME"
          ? "Part-time"
          : employmentType === "CONTRACTOR"
            ? "Contract"
            : employmentType),
    experience: String(data.experience || "").trim(),
    date,
    dateLabel: formatDateLabel(date),
    dateModified: toIsoDate(data.updated || data.date_modified || date),
    validThrough: toIsoDate(data.valid_through) || "",
    applyEmail: String(data.apply_email || careersHiringEmail).trim(),
    featured:
      data.featured === true ||
      data.featured === "true" ||
      data.featured === "yes" ||
      data.featured === 1,
    draft,
    published: !draft,
    keywords: normalizeKeywords(data.seo_keywords || data.keywords),
    seoTitle: String(data.seo_title || data.title || "").trim(),
    seoDescription: String(
      data.seo_description || data.excerpt || data.summary || ""
    ).trim(),
    bodyMarkdown,
    bodyHtml,
    filename,
  };
}

function listMarkdownFiles() {
  ensureJobsDir();
  return fs
    .readdirSync(JOBS_DIR)
    .filter((name) => name.toLowerCase().endsWith(".md"))
    .sort();
}

export function getAllJobs({ includeDrafts = false } = {}) {
  return listMarkdownFiles()
    .map((filename) => {
      try {
        return parseJobFile(filename);
      } catch (error) {
        console.warn(`[jobs] Skipping ${filename}:`, error.message);
        return null;
      }
    })
    .filter(Boolean)
    .filter((job) => includeDrafts || !job.draft)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function getJobs() {
  return getAllJobs({ includeDrafts: false });
}

export function getJob(slug) {
  return getJobs().find((job) => job.slug === slug) || null;
}

export function getJobSlugs() {
  return getJobs().map((job) => job.slug);
}

export function getRelatedJobs(job, limit = 3) {
  const jobs = getJobs().filter((item) => item.slug !== job.slug);
  const sameDept = jobs.filter((item) => item.department === job.department);
  return (sameDept.length > 0 ? sameDept : jobs).slice(0, limit);
}

export function toClientJob(job) {
  if (!job) return null;
  return {
    slug: job.slug,
    title: job.title,
    excerpt: job.excerpt,
    team: job.team,
    department: job.department,
    departmentLabel: job.departmentLabel,
    location: job.location,
    employmentType: job.employmentType,
    typeLabel: job.typeLabel,
    experience: job.experience,
    date: job.date,
    dateLabel: job.dateLabel,
    dateModified: job.dateModified,
    validThrough: job.validThrough,
    applyEmail: job.applyEmail,
    featured: job.featured,
    keywords: job.keywords,
    seoTitle: job.seoTitle,
    seoDescription: job.seoDescription,
    bodyHtml: job.bodyHtml,
  };
}

export function getClientJobs() {
  return getJobs().map(toClientJob);
}
