import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Shared/Container/Container";
import { API_BASE, API_MEDIA } from "@/config/api";

interface ApiCategory {
  _id: string;
  name: string;
  slug: string;
}
interface ApiAuthor {
  _id: string;
  name: string;
  email: string;
}
interface ApiBlogItem {
  _id: string;
  slug: string;
  title: string;
  readMinutes?: number;
  banner?: string;
  createdAt?: string;
  category?: ApiCategory | string;
  author?: ApiAuthor | string;
}

async function fetchBlogsByCategory(slug: string): Promise<ApiBlogItem[]> {
  const res = await fetch(
    `${API_BASE}/blogs/category/${encodeURIComponent(slug)}`,

    { next: { revalidate: 60 } },
  );
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

function toListCard(blog: ApiBlogItem) {
  const authorName =
    typeof blog.author === "object" && blog.author
      ? (blog.author as ApiAuthor).name
      : "Admin";
  const categoryName =
    typeof blog.category === "object" && blog.category
      ? (blog.category as ApiCategory).name
      : "Blog";
  const date = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const readTime = blog.readMinutes ? `${blog.readMinutes} min read` : "";
  const image = blog.banner
    ? blog.banner.startsWith("http")
      ? blog.banner
      : `${API_MEDIA}/${blog.banner.replace(/^\/+/, "")}`
    : "/assets/images/Innovative-Strategies_-Real-Results.png";
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: "",
    author: authorName,
    date,
    readTime,
    category: categoryName,
    image,
  };
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const apiBlogs = await fetchBlogsByCategory(slug);
  const cards = apiBlogs.map(toListCard);

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Category</h2>
          <p className="text-gray-600">{slug}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Image
                src={post.image}
                alt={post.title}
                width={400}
                height={192}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <span className="bg-tertiary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold mr-3">
                    {post.category}
                  </span>
                  {post.readTime ? (
                    <span className="text-gray-500 text-sm">
                      {post.readTime}
                    </span>
                  ) : null}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Image
                      src="/assets/images/Our-Story-Team-Members.png"
                      alt={post.author}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {post.author}
                      </p>
                      {post.date ? (
                        <p className="text-xs text-gray-500">{post.date}</p>
                      ) : null}
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary font-semibold hover:text-secondary transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
