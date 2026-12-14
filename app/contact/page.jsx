import ContactPage from "./ContactPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/contact",
  name: "Contact",
  title: "Contact My Home Anandam",
  description:
    "Contact My Home Anandam for price, floor plan, brochure, payment plan, site visit and project information.",
  keywords: [
    "My Home Anandam contact",
    "My Home Anandam phone number",
    "My Home Anandam enquiry",
    "My Home Anandam site visit",
  ],
};

export const metadata = pageMetadata(PAGE);

export default function Page() {
  const schema = pageSchema(PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ContactPage />
    </>
  );
}
