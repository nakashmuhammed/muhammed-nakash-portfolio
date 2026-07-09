export default function Hero() {
  return (
    <section className="flex min-h-screen items-center">
      <div className="max-w-3xl">
        <p className="mb-4 text-blue-400 font-medium">
          👋 Welcome to my portfolio
        </p>

        <h1 className="text-6xl font-bold leading-tight">
          Hi, I'm
          <span className="text-blue-500"> Muhammed Nakash</span>
        </h1>

        <h2 className="mt-4 text-2xl text-gray-300">
          Frontend Developer
        </h2>

        <p className="mt-6 max-w-xl text-gray-400 leading-8">
          I build modern, responsive and high-performance web applications
          using React, Next.js, TypeScript and Node.js.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition">
            View Projects
          </button>

          <button className="rounded-lg border border-gray-600 px-6 py-3 hover:border-blue-500 transition">
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
}