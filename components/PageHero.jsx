import { CurrentDate } from "@/lib/utils";
import Link from "next/link";

export default function PageHero({ title }) {
  return (
    <section className="relative w-full h-[200px] md:h-[250px] flex items-center justify-center">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/banners/myhomeanandam.webp')",
        }}
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center text-white">

        <div className="uppercase tracking-widest text-sm md:text-base mb-2">
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>{title}</span>
          <p className="text-sm mt-1 lg:text-white/70">
                        <span className="font-semibold lg:text-white/90">
                          Last Updated:
                        </span>{" "}
                        {CurrentDate()}
                      </p>
        </div>
      </div>

    </section>
  );
}