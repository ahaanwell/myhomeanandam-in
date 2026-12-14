import DisclaimerPage from "./DisclaimerPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/disclaimer",
  name: "Disclaimer",
  title: "Disclaimer",
  description:
    "Read the My Home Anandam disclaimer covering project information, prices, images, approvals, RERA status and buyer due diligence.",
  keywords: [
    "My Home Anandam disclaimer",
    "project information disclaimer",
    "real estate disclaimer",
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
      <DisclaimerPage />
    </>
  );
}
