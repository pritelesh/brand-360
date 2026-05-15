import React from "react";
import Link from "next/link";
import BlogDetailsHero from "@/components/Pages/Blog/BlogDetails/BlogDetailsHero/BlogDetailsHero";
import BlogContent from "@/components/Pages/Blog/BlogDetails/BlogContent/BlogContent";
import BlogSidebar from "@/components/Pages/Blog/BlogDetails/BlogSidebar/BlogSidebar";
import Container from "@/components/Shared/Container/Container";
import { API_BASE, API_MEDIA } from "@/config/api";

// Ensure this page is always server-rendered dynamically
export const dynamic = "force-dynamic";

interface ApiBlogBySlug {
  _id: string;
  id?: string;
  slug: string;
  title: string;
  content?: string;
  readMinutes?: number;
  tags?: string[];
  banner?: string;
  createdAt?: string;
  category?: string | { _id: string; name: string; slug: string };
  author?: string | { _id: string; name: string; email?: string };
}

function mapApiToPost(api: ApiBlogBySlug) {
  const authorName =
    typeof api.author === "object" && api.author ? api.author.name : "Admin";
  const categoryName =
    typeof api.category === "object" && api.category
      ? api.category.name
      : "Blog";
  const publishDate = api.createdAt || new Date().toISOString();
  const readTime = api.readMinutes ? `${api.readMinutes} min read` : "";
  const image = api.banner
    ? api.banner.startsWith("http")
      ? api.banner
      : `${API_MEDIA}/${api.banner.replace(/^\/+/, "")}`
    : "/assets/images/Innovative-Strategies_-Real-Results.png";
  const content = api.content || "";
  const excerpt = content
    .replace(/<[^>]+>/g, " ")
    .trim()
    .slice(0, 180);
  return {
    slug: api.slug,
    title: api.title,
    excerpt,
    content,
    author: authorName,
    authorImage: "/assets/images/Our-Story-Team-Members.png",
    publishDate,
    readTime,
    category: categoryName,
    tags: api.tags || [],
    image,
    featured: false,
  };
}

async function fetchBlogBySlug(slug: string): Promise<ApiBlogBySlug | null> {
  const res = await fetch(
    `${API_BASE}/blogs/slug/${encodeURIComponent(slug)}`,
    {
      cache: "no-store",
    },
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data || null;
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const apiBlog = await fetchBlogBySlug(slug);

  if (!apiBlog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blog"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const post = mapApiToPost(apiBlog);

  return (
    <div className="min-h-screen bg-white">
      <BlogDetailsHero post={post} />

      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BlogContent post={post} />
            </div>
            <div className="lg:col-span-1">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </Container>

      {/* RelatedPosts requires full list; can be re-enabled after list API integration */}
    </div>
  );
}

