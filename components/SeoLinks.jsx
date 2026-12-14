import { SITE_URL } from "@/lib/seo";

export { SITE_URL };

// Anchor text is always bold; no underline or colour change (inherits from surrounding text).
export function IntLink({ href, children }) {
  return (
    <a href={`${SITE_URL}${href}`} className="text-blue-800">
      <strong>{children}</strong>
    </a>
  );
}

export function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="nofollow noopener noreferrer" className="text-blue-800">
      <strong>{children}</strong>
    </a>
  );
}
