import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-white px-4 py-16 flex items-center justify-center">
      <div className="max-w-2xl text-center">
        <p className="text-primary font-semibold tracking-widest uppercase mb-3">
          Error 404
        </p>
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
          The page you are looking for does not exist or may have moved. Explore My Home Anandam from the homepage or use the navigation menu to find the information you need.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3 rounded-full transition-colors"
          >
            Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary/5 font-semibold px-7 py-3 rounded-full transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
