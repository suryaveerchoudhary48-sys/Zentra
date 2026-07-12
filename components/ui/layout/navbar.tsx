"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const links = [
  "Home",
  "Products",
  "Categories",
  "About Us",
  "FAQ",
  "Contact",
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F4AA8] text-xl font-bold text-white shadow-sm">
            Z
          </div>

          <span className="text-3xl font-bold tracking-tight text-[#1F4AA8]">
            Zentra
          </span>

        </Link>

        {/* Navigation */}

        <nav className="hidden items-center gap-12 md:flex">
          {links.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[18px] font-medium text-zinc-700 transition hover:text-[#1F4AA8]"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA */}

        <button className="flex items-center gap-3 rounded-full bg-[#1F4AA8] px-8 py-4 text-[17px] font-semibold text-white transition hover:bg-[#163b89]">

          Get Quote

          <ArrowUpRight size={20} />

        </button>

      </div>
    </header>
  );
}