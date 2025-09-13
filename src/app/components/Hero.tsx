"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isOverImage, setIsOverImage] = useState(false);

  useEffect(() => {
    const target = document.getElementById("image-section");
    if (!target) return;

    // Trigger when the image hits the center of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsOverImage(entry.isIntersecting);
        });
      },
      {
        root: null,
        // When the image crosses the middle of the screen
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative h-screen bg-white">
      {/* Sticky center hero text (pins while inside this section) */}
      <div className="sticky top-[50%] -translate-y-1/2 z-30 flex items-center justify-center pointer-events-none">
        <div className="relative text-center">
          <h1
            className={`text-[150px] font-bold leading-none transition-colors duration-300 ${
              isOverImage ? "text-white" : "text-black"
            }`}
          >
            Work. Life.
          </h1>

          {/* "Redefined" positioned relative to the heading — tweak left/top % if you want pixel-perfect */}
          <span
            className={`absolute text-[80px] font-normal transition-colors duration-300 ${
              isOverImage ? "text-white" : "text-black"
            }`}
            style={{ left: "58%", top: "78%" }}
          >
            Redefined
          </span>

          <p
            className={`mt-10 max-w-lg text-md font-semibold leading-relaxed transition-colors duration-300 ${
              isOverImage ? "text-white" : "text-gray-700"
            }`}
          >
            Workspaces your team looks forward to. <br />
            Lifestyle venues that capture the essence of the future.
          </p>
        </div>
      </div>
    </section>
  );
}
