import React from "react";
import Link from "next/link";
import Image from "next/image";
import { API_BASE } from "@/config/api";

interface ApiCategoryItem {
  _id: string;
  id?: string;
  name: string;
  slug?: string;
}
interface SidebarCategory {
  name: string;
  slug: string;
  count?: number;
}

async function fetchCategories(): Promise<ApiCategoryItem[]> {
  const res = await fetch(`${API_BASE}/category?limit=10`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

const BlogSidebar: React.FC = async () => {
  const categories: SidebarCategory[] = (await fetchCategories()).map(
    (c): SidebarCategory => ({
      name: c.name,
      slug: c.slug || c.name.toLowerCase().replace(/\s+/g, "-"),
    }),
  );

  const popularPosts = [
    {
      title: "10 Essential SEO Tools for 2024",
      slug: "essential-seo-tools-2024",
      image: "/assets/images/Group-18787-1-1.png",
      date: "2024-01-20",
    },
    {
      title: "Social Media Marketing Trends",
      slug: "social-media-marketing-trends",
      image: "/assets/images/Group-18789-1-3.png",
      date: "2024-01-18",
    },
    {
      title: "Content Strategy That Converts",
      slug: "content-strategy-converts",
      image: "/assets/images/Group-18802.png",
      date: "2024-01-16",
    },
  ];

  const tags = [
    "SEO",
    "Marketing",
    "Social Media",
    "Content",
    "Analytics",
    "PPC",
    "Email Marketing",
    "Automation",
    "Strategy",
    "Growth",
  ];

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-syne font-extrabold text-gray-900 mb-4">
          Search Articles
        </h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search articles..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button className="absolute right-2 top-2 p-1 text-gray-400 hover:text-gray-600">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-syne font-extrabold text-gray-900 mb-4">
          Categories
        </h3>
        <ul className="space-y-2">
          {categories.map((category, index) => (
            <li key={index}>
              <Link
                href={`/blog/category/${category.slug}`}
                className="flex items-center justify-between text-gray-600 hover:text-primary transition-colors"
              >
                <span>{category.name}</span>
                {category.count ? (
                  <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-full text-sm">
                    {category.count}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Posts */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-syne font-extrabold text-gray-900 mb-4">
          Popular Posts
        </h3>
        <div className="space-y-4">
          {popularPosts.map((post, index) => (
            <Link
              key={index}
              href={`/blog/${post.slug}`}
              className="flex gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                  {post.title}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-syne font-extrabold text-gray-900 mb-4">
          Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Link
              key={index}
              href={`/blog/tag/${tag.toLowerCase()}`}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-tertiary/20 hover:text-primary transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white relative overflow-hidden group">
        <h3 className="text-lg font-syne font-extrabold mb-2">Stay Updated</h3>
        <p className="text-tertiary text-sm mb-4 font-dm-sans font-light">
          Get the latest digital marketing insights delivered to your inbox.
        </p>
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
          />
          <button className="w-full bg-white text-primary font-dm-sans font-semibold py-4 rounded-xl hover:bg-tertiary/10 transition-colors shadow-lg shadow-black/10">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
