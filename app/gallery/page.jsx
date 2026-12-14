import BlogSection from "@/components/BlogsSection";
import GalleryPage from "./GalleryPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/gallery",
  name: "Gallery",
  title: "My Home Anandam Gallery - Images & Views",
  description:
    "View My Home Anandam gallery images, including proposed towers, clubhouse, swimming pool, landscaped areas and apartment interiors.",
  keywords: [
    "My Home Anandam gallery",
    "My Home Anandam images",
    "My Home Anandam photos",
    "My Home Anandam clubhouse",
    "My Home Anandam apartment interiors",
  ],
  image: {
    url: "/images/banners/my-home-anandam.webp",
    width: 1200,
    height: 720,
    alt: "My Home Anandam gallery",
  },
};

export const metadata = pageMetadata(PAGE);

const FAQS = [
  {
    q: "What does the My Home Anandam Gallery include?",
    a: "The My Home Anandam Gallery is intended to feature project photographs, architectural renders, 3D visualisations, apartment layouts, and clubhouse designs. It will help buyers understand the proposed residential development, its towers, open spaces, and lifestyle facilities.",
  },
  {
    q: "How many towers and apartments are planned at My Home Anandam?",
    a: "My Home Anandam is planned across 52 acres with 8 residential towers and approximately 1,840 apartments. The towers are proposed with around 38 to 44 storeys, offering 2, 3, and 4 BHK configurations.",
  },
  {
    q: "Can NRI buyers explore My Home Anandam through the gallery?",
    a: "Yes. NRI buyers can use the available project renders, apartment layouts, brochures, and virtual presentations to understand the proposed development remotely. These resources can provide an initial overview before arranging a physical site visit.",
  },
  {
    q: "Does the gallery show the green spaces at My Home Anandam?",
    a: "The project visualisations are intended to showcase the planned landscaped areas and outdoor spaces. Approximately 80% of the 52-acre development is proposed as open space, subject to the final approved master plan.",
  },
  {
    q: "Is there a virtual tour of My Home Anandam model apartments?",
    a: "Available virtual tours and 3D visualisations can help buyers explore the proposed 2, 3, and 4 BHK apartment configurations. Buyers can request the latest available walkthroughs and interior presentations from the project team.",
  },
  {
    q: "How can I get the full video walkthrough of My Home Anandam?",
    a: "You can submit your contact details through the enquiry form to request available project videos, architectural presentations, and apartment walkthroughs. The latest available materials can be shared through your registered contact details.",
  },
  {
    q: "Does the gallery show views from the upper floors?",
    a: "Available architectural renders may provide an idea of the proposed tower elevations and surrounding views. Actual views from individual floors will depend on tower orientation, floor level, surrounding developments, and site conditions.",
  },
  {
    q: "Are there photos of the clubhouse and its amenities?",
    a: "The gallery can include architectural visualisations of the proposed 50,000 sq. ft. clubhouse and its planned lifestyle facilities. The clubhouse is expected to feature more than 40 indoor and outdoor amenities. Final facilities and specifications should be confirmed through the developer's official brochure.",
  },
];

export default function Page() {
  const schema = pageSchema(PAGE);
  schema["@graph"].push({
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <GalleryPage />
      <BlogSection />
    </>
  );
}
