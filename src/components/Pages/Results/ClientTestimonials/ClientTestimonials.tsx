import Image from "next/image";
import Container from "@/components/Shared/Container/Container";
import { API_BASE, API_MEDIA } from "@/config/api";

interface ITestimonial {
  _id: string;
  name: string;
  company: string;
  companyRole: string;
  review: string;
  rating: number;
  profile?: string;
  companyUrl?: string;
}

async function fetchTestimonials(): Promise<ITestimonial[]> {
  try {
    const res = await fetch(`${API_BASE}/testimonials`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

const ClientTestimonials = async () => {
  const dynamicTestimonials = await fetchTestimonials();

  const testimonials =
    dynamicTestimonials.length > 0 ? dynamicTestimonials : [];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our clients
            have to say about working with Brand 360.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const profileImage = testimonial.profile?.startsWith("http")
              ? testimonial.profile
              : `${API_MEDIA}/${testimonial.profile || "assets/images/Our-Story-Team-Members.png"}`;

            return (
              <div
                key={testimonial._id}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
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

                <p className="text-gray-600 mb-6 italic">
                  &quot;{testimonial.review}&quot;
                </p>

                <div className="flex items-center">
                  <div className="relative w-12 h-12 mr-4">
                    <Image
                      src={profileImage}
                      alt={testimonial.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.companyRole}
                    </p>
                    {testimonial.companyUrl ? (
                      <a
                        href={testimonial.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary font-medium hover:underline"
                      >
                        {testimonial.company}
                      </a>
                    ) : (
                      <p className="text-sm text-primary font-medium">
                        {testimonial.company}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ClientTestimonials;
