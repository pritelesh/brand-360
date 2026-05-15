import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import Container from "@/components/Shared/Container/Container";
import BlogSearchFilter from "./BlogSearchFilter";
import { API_BASE, API_MEDIA } from "@/config/api";

interface ApiBlogItem {
  _id: string;
  slug: string;
  title: string;
  content?: string;
  readMinutes?: number;
  createdAt?: string;
  banner?: string;
  category?: { _id: string; name: string; slug: string } | string;
  author?: { _id: string; name: string; email: string } | string;
}

interface ApiCategoryItem {
  _id: string;
  id: string;
  name: string;
  slug: string;
}

async function fetchBlogs(
  search?: string,
  category?: string,
): Promise<ApiBlogItem[]> {
  const url = new URL(`${API_BASE}/blogs`);
  if (search) url.searchParams.set("search", search);
  if (category) url.searchParams.set("category", category);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

async function fetchCategories(): Promise<ApiCategoryItem[]> {
  const res = await fetch(`${API_BASE}/category`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

function toListCard(blog: ApiBlogItem) {
  const authorName =
    typeof blog.author === "object" && blog.author ? blog.author.name : "Admin";
  const categoryName =
    typeof blog.category === "object" && blog.category
      ? blog.category.name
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
    ? `${API_MEDIA}/${blog.banner}`
    : "/assets/images/Innovative-Strategies_-Real-Results.png";
  const plain = (blog.content || "").replace(/<[^>]+>/g, " ");
  const excerpt = plain.trim().slice(0, 140) || "";
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt,
    author: authorName,
    date,
    readTime,
    category: categoryName,
    image,
  };
}

interface AllPostsProps {
  searchParams?: Record<string, string | string[] | undefined>;
}

// Helper to get initials from name
const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const AllPosts = async ({ searchParams }: AllPostsProps) => {
  const search =
    typeof searchParams?.search === "string" ? searchParams.search : undefined;
  const category =
    typeof searchParams?.category === "string"
      ? searchParams.category
      : undefined;

  const [apiBlogs, apiCategories] = await Promise.all([
    fetchBlogs(search, category),
    fetchCategories(),
  ]);

  const allPosts = apiBlogs
    .filter((blog) => blog.title !== "Test Blog hello world")
    .map(toListCard);
  const categories = apiCategories.map((c) => ({
    id: c.id || c._id,
    name: c.name,
    slug: c.slug,
  }));

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[26px] md:text-[40px] leading-[1.1] text-primary mb-6">
            Explore All <i className="text-[#BFA85F]">Articles</i>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-dm-sans font-light leading-relaxed">
            Browse our complete collection of digital marketing articles,
            guides, and insights.
          </p>
        </div>

        <Suspense fallback={null}>
          <BlogSearchFilter
            categories={categories}
            currentSearch={search}
            currentCategory={category}
          />
        </Suspense>

        {allPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {allPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-[8px] border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {/* Category & Read Time */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-dm-sans font-bold text-[9px] tracking-[0.15em] uppercase text-[#BFA85F]">
                      {post.category}
                    </span>
                    <span className="font-dm-sans font-light text-[9px] tracking-[0.05em] text-gray-400">
                      • {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-instrument-serif font-normal text-[18px] leading-[1.3] text-primary mb-2 group-hover:text-[#BFA85F] transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="font-dm-sans font-light text-[13px] leading-[1.65] text-gray-500 mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto">
                    {/* Meta Row (Bottom) */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-50">
                      <div className="flex items-center gap-3">
                        {/* Initials Avatar */}
                        <div className="w-[32px] h-[32px] rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                          <span className="font-dm-sans font-semibold text-[10px] text-primary">
                            {getInitials(post.author)}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-dm-sans font-semibold text-[11px] text-primary">
                            {post.author}
                          </span>
                          <span className="font-dm-sans font-light text-[10px] text-gray-400">
                            {post.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Read More Link */}
                    <div className="pt-4">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-dm-sans font-medium text-[12px] tracking-[0.05em] text-[#BFA85F] flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-500 max-w-sm mx-auto">
              Try adjusting your search term or selecting a different category.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
};

export default AllPosts;
