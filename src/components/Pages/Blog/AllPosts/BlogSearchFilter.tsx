"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface BlogSearchFilterProps {
  categories: Category[];
  currentSearch?: string;
  currentCategory?: string;
}

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const XIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const DEBOUNCE_MS = 400;

const BlogSearchFilter = ({
  categories,
  currentSearch = "",
  currentCategory = "",
}: BlogSearchFilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Local state for the controlled input — initialised from server-rendered value
  const [searchTerm, setSearchTerm] = useState(currentSearch);

  // Keep local state in sync when the server re-renders with different props
  // (e.g. user presses Back button)
  useEffect(() => {
    setSearchTerm(currentSearch);
  }, [currentSearch]);

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString());
      Object.entries(params).forEach(([name, value]) => {
        if (value === null || value === "") {
          newParams.delete(name);
        } else {
          newParams.set(name, value);
        }
      });
      return newParams.toString();
    },
    [searchParams],
  );

  // Debounce: push URL update 400 ms after the user stops typing
  useEffect(() => {
    const trimmed = searchTerm.trim();

    // Skip if nothing changed compared to the current URL param
    const currentUrlSearch = searchParams.get("search") ?? "";
    if (trimmed === currentUrlSearch) return;

    const timer = setTimeout(() => {
      router.push(`?${createQueryString({ search: trimmed, page: "1" })}`, {
        scroll: false,
      });
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const handleCategoryChange = (slug: string) => {
    router.push(
      `?${createQueryString({ category: slug === "all" ? "" : slug, page: "1" })}`,
      { scroll: false },
    );
  };

  const clearSearch = () => {
    setSearchTerm("");
    router.push(`?${createQueryString({ search: "", page: "1" })}`, {
      scroll: false,
    });
  };

  const clearAll = () => {
    setSearchTerm("");
    router.push("/blog", { scroll: false });
  };

  const hasActiveFilters = currentSearch || currentCategory;

  return (
    <div className="mb-12 space-y-4  z-10">
      {/* Row 1: Search */}
      <div className="relative group bg-white rounded-2xl shadow-sm border border-gray-200">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none">
          <SearchIcon />
        </span>
        <input
          type="text"
          placeholder="Search articles, guides, insights..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-14 pr-14 py-4 rounded-2xl bg-transparent focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all text-gray-900 placeholder-gray-400 text-base"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <XIcon />
          </button>
        )}
      </div>

      {/* Row 2: Category Pills */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 px-5 py-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Filter by Category
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleCategoryChange("all")}
            className={`px-4 py-1.5 rounded-full text-[12px] font-medium font-dm-sans transition-all duration-300 ${
              !currentCategory
                ? "bg-[#BFA85F] text-black shadow-lg shadow-[#BFA85F]/20"
                : "border border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-900"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id || cat.slug}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-[12px] font-medium font-dm-sans transition-all duration-300 ${
                currentCategory === cat.slug
                  ? "bg-[#BFA85F] text-black shadow-lg shadow-[#BFA85F]/20"
                  : "border border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-900"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active filter tags */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          <span className="text-xs text-gray-500 font-medium">Active:</span>
          {currentSearch && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-tertiary/10 text-primary rounded-full text-xs font-semibold border border-orange-200">
              &quot;{currentSearch}&quot;
              <button onClick={clearSearch} className="hover:text-secondary">
                <XIcon size={12} />
              </button>
            </span>
          )}
          {currentCategory && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-tertiary/10 text-primary rounded-full text-xs font-semibold border border-orange-200">
              {categories.find((c) => c.slug === currentCategory)?.name ??
                currentCategory}
              <button
                onClick={() => handleCategoryChange("all")}
                className="hover:text-secondary"
              >
                <XIcon size={12} />
              </button>
            </span>
          )}
          <button
            onClick={clearAll}
            className="text-xs text-gray-400 hover:text-red-500 font-semibold underline underline-offset-4 transition-colors"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogSearchFilter;
