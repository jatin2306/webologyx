import { notFound } from "next/navigation";
import BlogArticleContent from "@/components/BlogArticleContent";
import {
  buildBlogArticleJsonLd,
  getBlogPostKeywords,
} from "@/data/blogSeo";
import {
  getBlogPost,
  getBlogSlugs,
  getRelatedPosts,
  toClientPost,
} from "@/lib/blog";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const image = post.featuredImage
    ? {
        url: post.featuredImage,
        alt: post.title,
      }
    : undefined;

  return buildPageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: getBlogPostKeywords(post),
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.dateModified || post.date,
    authors: [post.author || brandName],
    section: post.categoryLabel,
    tags: [...(post.tags || []), ...(post.keywords || [])],
    image,
  });
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 2).map(toClientPost);
  const articleJsonLd = buildBlogArticleJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogArticleContent post={toClientPost(post)} related={related} />
    </>
  );
}
