import BlogPageContent from "@/components/BlogPageContent";
import { blogMetaKeywords, buildBlogIndexJsonLd } from "@/data/blogSeo";
import {
  intentKeywords,
  locationKeywords,
  mergePageKeywords,
} from "@/data/seoCatalog";
import { getClientBlogPosts, getBlogPosts } from "@/lib/blog";
import { brandName } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  const posts = getBlogPosts();
  return buildPageMetadata({
    title: "Blogs — Software, AI and Growth Insights",
    description: `Blogs from ${brandName}: practical articles on software development, AI automation, mobile apps, SEO, and product growth — from a Noida team shipping for 12+ years.`,
    path: "/blog",
    keywords: mergePageKeywords(
      blogMetaKeywords,
      intentKeywords.slice(0, 8),
      locationKeywords.slice(0, 6),
      posts.flatMap((post) => (post.keywords || []).slice(0, 2))
    ),
  });
}

export default function BlogPage() {
  const posts = getBlogPosts();
  const blogJsonLd = buildBlogIndexJsonLd(posts);
  const clientPosts = getClientBlogPosts();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <BlogPageContent posts={clientPosts} />
    </>
  );
}
