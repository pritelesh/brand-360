import BlogHero from "@/components/Pages/Blog/BlogHero/BlogHero";
import AllPosts from "@/components/Pages/Blog/AllPosts/AllPosts";
import NewsletterSignup from "@/components/Pages/Blog/NewsletterSignup/NewsletterSignup";

// Ensure this page is always server-rendered dynamically so that
// searchParams (search, category) always trigger a fresh API call.
export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <div>
      <BlogHero />
      <AllPosts searchParams={params} />
      <NewsletterSignup />
    </div>
  );
}
