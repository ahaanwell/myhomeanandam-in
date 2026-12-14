import BlogSection from "@/components/BlogsSection";
import MasterPlanPage from "./MasterPlanPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/master-plan",
  name: "Master Plan",
  title: "My Home Anandam Master Plan, Layout & Amenities",
  description:
    "Explore the My Home Anandam Master Plan, including tower layout, landscaped spaces, clubhouse, amenities and internal access routes in East Bengaluru.",
  keywords: [
    "My Home Anandam master plan",
    "My Home Anandam site plan",
    "My Home Anandam layout",
    "My Home Anandam towers",
    "My Home Anandam 52 acres",
  ],
  image: { url: "/images/master-plan.webp", width: 1250, height: 750, alt: "My Home Anandam master plan" },
};

// FAQ schema – keep in sync with the FAQ section in MasterPlanPage.jsx
const FAQS = [
  {
    q: "What is the total land area of My Home Anandam?",
    a: "My Home Anandam is being developed on 52 acres on Whitefield–Hoskote Main Road in East Bengaluru.",
  },
  {
    q: "How many towers are there in the My Home Anandam master plan?",
    a: "My Home Anandam comprises 8 residential towers with approximately 1,840 homes. Each tower offers 4 or 6 apartments per floor.",
  },
  {
    q: "How big is the clubhouse at My Home Anandam?",
    a: "The proposed development includes a 50,000 sq. ft. clubhouse and 40+ indoor and outdoor amenities across the community.",
  },
  {
    q: "How many apartments are there on each floor?",
    a: "Each tower offers 4 or 6 apartments per floor.",
  },
  {
    q: "Is the My Home Anandam master plan final?",
    a: "No. My Home Anandam is in the pre-launch phase, so the final approved master plan may differ from preliminary information. Buyers should rely on the latest official documents and RERA application status.",
  },
  {
    q: "How can I download the My Home Anandam master plan?",
    a: "You can request the My Home Anandam master plan using the Download option on this page. The official approved layout will be shared once the project launches.",
  },
];

export const metadata = pageMetadata(PAGE);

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
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}
