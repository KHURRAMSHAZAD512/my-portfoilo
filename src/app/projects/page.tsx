export default function ProjectsPage() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-white text-gray-900">
      <h2 className="text-4xl font-bold mb-6">🚀 My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full px-6">
        <a href="https://github.com" target="_blank" className="p-6 bg-gray-100 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="font-semibold text-blue-600 text-xl">Project 1</h3>
          <p className="text-gray-600 mt-2">GitHub project link</p>
        </a>
        <a href="https://vercel.com" target="_blank" className="p-6 bg-gray-100 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="font-semibold text-blue-600 text-xl">Project 2</h3>
          <p className="text-gray-600 mt-2">Vercel project link</p>
        </a>
      </div>
    </section>
  );
}
