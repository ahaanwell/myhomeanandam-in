import { fetchBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap() {
  let blogs = [];

  try {
    blogs = await fetchBlogs();
  } catch (error) {
    console.error("Failed to fetch blogs for sitemap:", error);
  }

  const blogUrls = blogs.map((blog) => {
    const url = new URL(
      `/${encodeURIComponent(blog.slug)}`,
      SITE_URL
    ).toString();
    const modified = new Date(blog.updatedAt || blog.createdAt);

    return {
      url,
      ...(Number.isNaN(modified.getTime()) ? {} : { lastModified: modified }),
    };
  });

  const staticPages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/price", priority: 0.8, changeFrequency: "monthly" },
    { path: "/floor-plan", priority: 0.8, changeFrequency: "monthly" },
    { path: "/location", priority: 0.8, changeFrequency: "monthly" },
    { path: "/master-plan", priority: 0.8, changeFrequency: "monthly" },
    { path: "/amenities", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.4, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  ].map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, SITE_URL).toString(),
    priority,
    changeFrequency,
  }));

  return [...staticPages, ...blogUrls];
}