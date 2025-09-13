import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      {/* Hero (with sticky text inside) */}
      <Hero />

      {/* Image behind Hero */}
      <section id="image-section" className="h-screen w-full">
        <img
          src="/heroimage.avif"
          alt="Workspace"
          className="w-full h-full object-cover"
        />
      </section>

      {/* More content */}
      <section className="h-screen flex items-center justify-center bg-gray-100">
        <p className="text-2xl">More content here...</p>
      </section>
    </div>
  );
}
