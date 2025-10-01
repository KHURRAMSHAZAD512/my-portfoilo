"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-4 shadow-lg">
      {/* Logo/Profile Small */}
      <div className="flex items-center gap-3">
        <Image
          src="/shahzad.jpg"
          alt="Khurram Shahzad"
          width={70}
          height={40}
          className="rounded-full border-2 border-yellow-400"
        />
        <span className="font-bold text-lg text-yellow-400">
          kurram shahzad International Portfolio
        </span>
      </div>

      {/* Links */}
      <div className="flex gap-6 font-medium">
        <Link href="/" className="hover:text-yellow-400 transition">
          Home
        </Link>
        <Link href="/about" className="hover:text-yellow-400 transition">
          About
        </Link>
        <Link href="/projects" className="hover:text-yellow-400 transition">
          Projects
        </Link>
        <Link href="/contact" className="hover:text-yellow-400 transition">
          Contact
        </Link>
      </div>
    </nav>
  );
}
