import Container from "@/components/Shared/Container/Container";
import { API_BASE, API_MEDIA } from "@/config/api";
import CaseStudiesFilter from "./CaseStudiesFilter";

interface ICaseStudy {
  _id: string;
  title: string;
  company: string;
  category: { name: string; slug: string } | string;
  challenge: string;
  solution: string;
  results: string[];
  banner: string;
  slug: string;
  orderNo: number;
}

async function fetchCaseStudies(): Promise<ICaseStudy[]> {
  try {
    const res = await fetch(`${API_BASE}/case-studies`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch (error) {
    console.error("Error fetching case studies:", error);
    return [];
  }
}

interface CaseStudiesProps {
  limit?: number;
}

const CaseStudies = async ({ limit = 0 }: CaseStudiesProps) => {
  const allCaseStudies = await fetchCaseStudies();
  const dynamicCaseStudies = limit
    ? allCaseStudies.slice(0, limit)
    : allCaseStudies;

  // Use dynamic data if available, filter placeholders, and prepare for display
  const displayCaseStudies = dynamicCaseStudies
    .filter(
      (study) =>
        !["FutureTech", "EcoStore", "StyleHub"].includes(study.company)
    )
    .map((study) => ({
      _id: study._id,
      title: study.title,
      company: study.company,
      categoryName:
        typeof study.category === "object"
          ? study.category.name
          : study.category,
      challenge: study.challenge,
      solution: study.solution,
      results: study.results,
      banner: study.banner?.startsWith("http")
        ? study.banner
        : `${API_MEDIA}/${study.banner}`,
      slug: study.slug,
    }));

  return (
    <section id="case-studies" className="py-20 bg-gray-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-instrument-serif font-normal text-[28px] md:text-[44px] leading-[1.1] text-primary mb-6">
            Proven Results & <i className="text-[#BFA85F]">Success Stories</i>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 font-dm-sans font-light leading-relaxed">
            Real results from real clients. See how we&apos;ve helped businesses
            across different industries achieve their digital marketing goals.
          </p>

          <CaseStudiesFilter caseStudies={displayCaseStudies} />
        </div>
      </Container>
    </section>
  );
};
export default CaseStudies;
