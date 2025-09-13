"use client";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [overImage, setOverImage] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    const imageSection = document.getElementById("image-section");
    const heroSection = document.getElementById("hero-section");
    if (!imageSection || !overlayRef.current || !heroSection) return;

    const compute = () => {
      const overlayRect = overlayRef.current!.getBoundingClientRect();
      const imageRect = imageSection.getBoundingClientRect();
      const heroRect = heroSection.getBoundingClientRect();

      const overlapAmount =
        Math.min(overlayRect.bottom, imageRect.bottom) - Math.max(overlayRect.top, imageRect.top);
      setOverImage(overlapAmount > 0);

      // Show overlay only while hero or image section is on screen
      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      const heroOnScreen = heroRect.top < viewportH && heroRect.bottom > 0;
      const imageOnScreen = imageRect.top < viewportH && imageRect.bottom > 0;
      setShowOverlay(heroOnScreen || imageOnScreen);
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    const ro = new ResizeObserver(compute);
    ro.observe(imageSection);
    ro.observe(heroSection);

    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
      ro.disconnect();
    };
  }, []);

  return (
    <section id="hero-section" className="relative h-screen bg-white">
      {/* Fixed overlay so it can overlap the next image section */}
      <div
        ref={overlayRef}
        className={`fixed left-0 top-1/2 -translate-y-1/2 w-full z-30 flex items-center justify-center pointer-events-none ${
          showOverlay ? "" : "hidden"
        }`}
      >
        <div className={`relative text-center ${overImage ? "text-white" : "text-black"}`}>
          <h1 className="text-[150px] font-bold leading-none">Work. Life.</h1>
          <span className="absolute text-[80px] font-normal left-[58%] top-[78%]">Redefined</span>
          <p className={`mt-10 max-w-lg text-md font-semibold leading-relaxed mx-auto ${overImage ? "text-white" : "text-gray-700"}`}>
            Workspaces your team looks forward to. <br />
            Lifestyle venues that capture the essence of the future.
          </p>
        </div>
      </div>
    </section>
  );
}
