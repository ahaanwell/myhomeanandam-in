import PrivacyPolicyPage from "./PrivacyPolicyPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/privacy-policy",
  name: "Privacy Policy",
  title: "Privacy Policy",
  description:
    "Read the My Home Anandam privacy policy covering information collection, use, sharing, cookies, security and user choices.",
  keywords: [
    "My Home Anandam privacy policy",
    "personal information policy",
    "website privacy policy",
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
      <PrivacyPolicyPage />
    </>
  );
}
