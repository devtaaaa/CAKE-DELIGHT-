import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#FFF8F0] min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
          Cake Delight
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#24140F]">
          Page Not Found
        </h1>
        <p className="text-sm text-[#3B2118]/75">
          That page isn’t on our menu, but our fresh 100% eggless cakes are waiting for you.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#3B2118] px-6 py-3 text-xs font-semibold text-[#FFF8F0]"
          >
            Back Home
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-[#3B2118]/25 bg-white px-6 py-3 text-xs font-semibold text-[#24140F]"
          >
            Explore Cakes
          </Link>
        </div>
      </div>
    </div>
  );
}
