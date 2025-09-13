"use client";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [overImage, setOverImage] = useState(false);

  useEffect(() => {
    const imageSection = document.getElementById("image-section");
    if (!imageSection || !headerRef.current) return;

    const compute = () => {
      const headerRect = headerRef.current!.getBoundingClientRect();
      const imageRect = imageSection.getBoundingClientRect();
      const overlap =
        Math.min(headerRect.bottom, imageRect.bottom) - Math.max(headerRect.top, imageRect.top);
      setOverImage(overlap > 0);
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    const observer = new ResizeObserver(compute);
    observer.observe(imageSection);
    observer.observe(headerRef.current);

    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
      observer.disconnect();
    };
  }, []);

  const linkClass = `transition-colors duration-300 ${overImage ? "text-white" : "text-blue-950"}`;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 py-3 shadow-sm ${
        overImage ? "bg-transparent" : "bg-white/80 backdrop-blur-md"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src="/Logo.svg" alt="Logo" className="h-14" />
      </div>

      {/* Nav Links */}
      <nav className="flex items-center gap-8 text-sm font-medium">
        <a href="#" className={linkClass}>Overview</a>
        <a href="#" className={linkClass}>Amenities</a>
        <a href="#" className={linkClass}>Location</a>
        <button
          className={`border px-5 py-2 rounded-md text-sm transition-colors duration-300 ${
            overImage ? "border-white text-white" : "border-blue-950 text-blue-950"
          }`}
        >
          Set up your business
        </button>
        <button className="bg-[#0d1a33] text-white px-5 py-2 rounded-md text-sm">
          Request Call Back
        </button>
      </nav>
    </header>
  );
}
