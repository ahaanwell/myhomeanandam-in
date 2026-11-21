import { notFound } from "next/navigation";
import BlogDetailsPage from "./BlogDetailsPage";
import { fetchBlogBySlug } from "@/lib/blogs";
import { SITE_URL } from "@/lib/seo";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;
  const blogData = await fetchBlogBySlug(blog);
  if (!blogData) notFound();
  const url = `${SITE_URL}/${encodeURIComponent(blog)}`;
  const imageUrl = blogData?.featuredImage?.url || `${SITE_URL}/images/banners/myhomeanandam.webp`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: blogData?.title,
        description: blogData?.metaDescription || "",
        image: [imageUrl],
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        inLanguage: "en-IN",
        datePublished: blogData?.createdAt || undefined,
        dateModified: blogData?.updatedAt || blogData?.createdAt || undefined,
        author: {
          "@type": "Organization",
          name: "My Home Anandam",
          url: `${SITE_URL}/`,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: blogData?.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogDetailsPage blogData={blogData} />
    </>
  );
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;

  const blogData = await fetchBlogBySlug(blog)
  if (!blogData) return {};

  const title = blogData?.metaTitle || blogData?.title;
  const description = blogData?.metaDescription || "";

  return {
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `${SITE_URL}/${encodeURIComponent(blog)}`,
    },
    title,
    description,
    authors: [{ name: "My Home Anandam", url: `${SITE_URL}/` }],
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${encodeURIComponent(blog)}`,
      siteName: "My Home Anandam",
      images: blogData?.featuredImage
        ? [
            {
              url: blogData.featuredImage.url,
              width: 1200,
              height: 630,
              alt: blogData.title,
            },
          ]
        : [],
      locale: "en_IN",
      type: "article",
      publishedTime: blogData?.createdAt,
      modifiedTime: blogData?.updatedAt || blogData?.createdAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: blogData?.featuredImage ? [blogData?.featuredImage?.url] : [],
    },
  };
}