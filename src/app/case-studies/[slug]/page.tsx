import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Shared/Container/Container";
import { API_BASE, API_MEDIA } from "@/config/api";
import StartYourJourney from "@/components/Pages/Results/StartYourJourney/StartYourJourney";

interface ICaseStudy {
  _id: string;
  title: string;
  company: string;
  category: { name: string; slug: string } | string;
  challenge: string;
  solution: string;
  results: string[];
  banner: string;
  content?: string;
  readMinutes?: number;
  author?: string;
  tags?: string[];
  faqs?: { question: string; answer: string }[];
  slug: string;
}

interface ITestimonial {
  _id: string;
  name: string;
  review: string;
  rating: number;
  profile?: string;
  companyRole?: string;
}

async function getCaseStudy(slug: string): Promise<ICaseStudy | null> {
  try {
    const res = await fetch(`${API_BASE}/case-studies/slug/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.error("Error fetching case study:", error);
    return null;
  }
}

async function getTestimonials(caseStudyId: string) {
  try {
    const res = await fetch(
      `${API_BASE}/testimonials?caseStudyId=${caseStudyId}`,
      {
        cache: "no-store",
      },
    );
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

export default async function CaseStudyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  if (!study) {
    return (
      <div className="py-24 text-center">
        <Container>
          <h1 className="text-4xl font-bold mb-6">Case Study Not Found</h1>
          <p className="text-gray-600 mb-8">
            We couldn&apos;t find the case study you&apos;re looking for.
          </p>
          <Link
            href="/case-studies"
            className="text-primary font-bold hover:underline"
          >
            ← Back to All Case Studies
          </Link>
        </Container>
      </div>
    );
  }

  const testimonials = await getTestimonials(study._id);

  const imageUrl = study.banner?.startsWith("http")
    ? study.banner
    : `${API_MEDIA}/${study.banner}`;

  const categoryName =
    typeof study.category === "object" ? study.category.name : study.category;

  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-24">
        <Container>
          <div className="text-center">
            <Link
              href="/case-studies"
              className="text-tertiary hover:text-white mb-6 inline-block font-medium traditions-colors transition-colors"
            >
              ← Back to Case Studies
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {study.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-4 text-lg">
              <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
                {categoryName}
              </span>
              <span className="text-tertiary font-medium">|</span>
              <span className="text-tertiary font-medium">
                {study.company}
              </span>
              {study.readMinutes && (
                <>
                  <span className="text-tertiary font-medium">|</span>
                  <span className="text-tertiary font-medium">
                    {study.readMinutes} min read
                  </span>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container>
          <div>
            <div className="relative h-[400px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl mb-16 group">
              <Image
                src={imageUrl}
                alt={study.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent pointer-events-none" />
            </div>

            <div className="grid lg:grid-cols-3 gap-16">
              <div className="lg:col-span-2 space-y-16">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-1 bg-primary rounded-full" />
                    <h2 className="text-3xl font-bold text-gray-900">
                      The Challenge
                    </h2>
                  </div>
                  <p className="text-xl text-gray-600 leading-relaxed font-light">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-1 bg-secondary rounded-full" />
                    <h2 className="text-3xl font-bold text-gray-900">
                      Our Strategy
                    </h2>
                  </div>
                  <p className="text-xl text-gray-600 leading-relaxed font-light">
                    {study.solution}
                  </p>
                </div>

                {study.content && (
                  <div className="pt-8 border-t border-gray-100">
                    <div
                      className="prose prose-lg max-w-none text-gray-700 unreset"
                      dangerouslySetInnerHTML={{ __html: study.content }}
                    />
                  </div>
                )}

                {study.tags && study.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-8">
                    {study.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-sm font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 sticky top-32 shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center border-b border-gray-200 pb-4">
                    Key Results
                  </h3>
                  <ul className="space-y-8">
                    {study.results.map((result, index) => (
                      <li key={index} className="flex items-start group">
                        <div className="bg-tertiary/20 p-2 rounded-lg mr-4 mt-1 transition-colors group-hover:bg-secondary flex-shrink-0">
                          <svg
                            className="w-5 h-5 text-primary"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-lg text-gray-700 font-semibold group-hover:text-gray-900 transition-colors">
                          {result}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-12 pt-8 border-t border-gray-200">
                    <p className="text-center text-gray-500 mb-6 text-sm">
                      Ready for similar results?
                    </p>
                    <Link
                      href="/contact"
                      className="block w-full text-center bg-primary text-white py-4 rounded-xl font-bold hover:bg-secondary transition-all shadow-lg transform hover:-translate-y-1 active:scale-95"
                    >
                      Start Your Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {testimonials.length > 0 && (
              <div className="mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-10">
                  Client Feedback
                </h2>
                <div className="grid gap-8">
                  {testimonials.map((testimonial: ITestimonial) => {
                    const profileImage = testimonial.profile?.startsWith("http")
                      ? testimonial.profile
                      : `${API_MEDIA}/${testimonial.profile || "assets/images/Our-Story-Team-Members.png"}`;

                    return (
                      <div
                        key={testimonial._id}
                        className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
                      >
                        <div className="flex items-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-5 h-5 text-yellow-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-xl text-gray-600 italic mb-8 leading-relaxed">
                          &quot;{testimonial.review}&quot;
                        </p>
                        <div className="flex items-center">
                          <div className="relative w-16 h-16 mr-4">
                            <Image
                              src={profileImage}
                              alt={testimonial.name}
                              fill
                              className="rounded-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">
                              {testimonial.name}
                            </h4>
                            <p className="text-gray-600">
                              {testimonial.companyRole}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {study.faqs && study.faqs.length > 0 && (
              <div className="mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                  Frequently Asked Questions
                </h2>
                <div className="grid gap-6">
                  {study.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      <StartYourJourney />
    </main>
  );
}
