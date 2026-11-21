import "server-only";

const BLOGS_API_URL =
  process.env.BLOG_API_URL ||
  "https://m2nblogcmsapi.vercel.app/api/blogs/project/my-home-anandam";
const BLOGS_API_KEY = process.env.BLOG_API_KEY;

async function fetchBlogApi(url) {
  if (!BLOGS_API_KEY) {
    throw new Error("BLOG_API_KEY must be configured to fetch blog content.");
  }

  return fetch(url, {
    headers: { "x-api-key": BLOGS_API_KEY },
    next: { revalidate: 3600 },
  });
}

export async function fetchBlogs() {
  const response = await fetchBlogApi(BLOGS_API_URL);

  if (!response.ok) {
    throw new Error(`Blog API request failed with status ${response.status}.`);
  }

  const data = await response.json();
  return Array.isArray(data?.blogs)
    ? data.blogs.filter(
        (blog) => blog && typeof blog.slug === "string" && blog.slug.trim()
      )
    : [];
}

export async function fetchBlogBySlug(slug) {
  const baseUrl = BLOGS_API_URL.replace(/\/+$/, "");
  const response = await fetchBlogApi(
    `${baseUrl}/slug/${encodeURIComponent(slug)}`
  );

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Blog API request failed with status ${response.status}.`);
  }

  const blog = await response.json();
  return blog && typeof blog === "object" ? blog : null;
}
