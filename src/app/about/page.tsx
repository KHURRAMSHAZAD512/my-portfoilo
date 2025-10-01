import Image from "next/image";

export default function About() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-900 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6">About Me</h2>

      {/* Profile Picture */}
      <Image
        src="/shahzad.jpg"
        alt="About Me"
        width={70}
        height={70}
        className="rounded-full border-4 border-yellow-500 shadow-lg mb-6"
      />

      <p className="max-w-3xl text-lg leading-relaxed">
        This is my international{" "}
        <span className="font-bold text-yellow-600">Portfolio</span>.  
        I am <span className="font-bold"></span> — passionate about creating
        modern, high-quality, and{" "}
        <span className="font-extrabold text-yellow-600 text-2xl">good Experiences</span>.  
        My mission is to design and develop websites that stand out globally.
      </p>
    </section>
  );
}
