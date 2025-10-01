"use client";
import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center bg-gradient-to-b from-gray-900 to-black text-white px-4">
      <Image
        src="/shahzad.jpg"
        alt="Profile"
        width={100}
        height={100}
        className="rounded-full border-4 border-yellow-400 shadow-xl"
      />
      <h1 className="mt-6 text-5xl font-extrabold">
         <span className="text-yellow-400">international Portfolio</span>
      </h1>
      <p className="mt-4 text-lg max-w-2xl">
        I am <span className="font-bold">khurram shahzad</span> — building modern websites with{" "}
        <span className="text-yellow-400">Next.js</span>.
      </p>
    </section>
  );
}
