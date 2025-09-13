"use client";
import { useEffect, useRef, useState } from "react";

function getClipInset(elemRect: DOMRect, targetRect: DOMRect) {
  const topClip = Math.max(0, targetRect.top - elemRect.top);
  const bottomClip = Math.max(0, elemRect.bottom - targetRect.bottom);
  const leftClip = Math.max(0, targetRect.left - elemRect.left);
  const rightClip = Math.max(0, elemRect.right - targetRect.right);
  // If no intersection, clip everything (hide) by setting full inset
  const intersects =
    Math.min(elemRect.right, targetRect.right) - Math.max(elemRect.left, targetRect.left) > 0 &&
    Math.min(elemRect.bottom, targetRect.bottom) - Math.max(elemRect.top, targetRect.top) > 0;
  if (!intersects) {
    return `${elemRect.height}px ${elemRect.width}px ${elemRect.height}px ${elemRect.width}px`;
  }
  return `${topClip}px ${rightClip}px ${bottomClip}px ${leftClip}px`;
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);

  const [h1Clip, setH1Clip] = useState<string>("9999px 9999px 9999px 9999px");
  const [spanClip, setSpanClip] = useState<string>("9999px 9999px 9999px 9999px");
  const [pClip, setPClip] = useState<string>("9999px 9999px 9999px 9999px");

  useEffect(() => {
    const imageSection = document.getElementById("image-section");
    if (!imageSection) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const targetRect = imageSection.getBoundingClientRect();
      if (h1Ref.current) setH1Clip(getClipInset(h1Ref.current.getBoundingClientRect(), targetRect));
      if (spanRef.current) setSpanClip(getClipInset(spanRef.current.getBoundingClientRect(), targetRect));
      if (pRef.current) setPClip(getClipInset(pRef.current.getBoundingClientRect(), targetRect));
    };

    const onScrollOrResize = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    const ro = new ResizeObserver(onScrollOrResize);
    ro.observe(imageSection);
    if (containerRef.current) ro.observe(containerRef.current);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="hero-section" className="relative h-screen bg-white">
      {/* Fixed overlay so it can overlap the next image section */}
      <div
        ref={containerRef}
        className="fixed left-0 top-1/2 -translate-y-1/2 w-full z-30 flex items-center justify-center pointer-events-none"
      >
        <div className="relative text-center">
          {/* H1 base (black) */}
          <h1 ref={h1Ref} className="text-[150px] font-bold leading-none text-black inline-block">
            Work. Life.
          </h1>
          {/* H1 overlap (white clipped to image intersection) */}
          <h1
            aria-hidden
            className="text-[150px] font-bold leading-none text-white pointer-events-none absolute left-1/2 -translate-x-1/2"
            style={{
              top: 0,
              clipPath: `inset(${h1Clip})`,
            }}
          >
            Work. Life.
          </h1>

          {/* Redefined base and clipped overlay */}
          <span ref={spanRef} className="absolute text-[80px] font-normal left-[58%] top-[78%] text-black">
            Redefined
          </span>
          <span
            aria-hidden
            className="absolute text-[80px] font-normal left-[58%] top-[78%] text-white pointer-events-none"
            style={{ clipPath: `inset(${spanClip})` }}
          >
            Redefined
          </span>

          {/* Paragraph base and clipped overlay */}
          <p ref={pRef} className="mt-10 max-w-lg text-md font-semibold leading-relaxed mx-auto text-gray-700">
            Workspaces your team looks forward to. <br />
            Lifestyle venues that capture the essence of the future.
          </p>
          <p
            aria-hidden
            className="mt-10 max-w-lg text-md font-semibold leading-relaxed mx-auto text-white pointer-events-none absolute left-1/2 -translate-x-1/2"
            style={{ clipPath: `inset(${pClip})`, top: "calc(100% + 40px)" }}
          >
            Workspaces your team looks forward to. <br />
            Lifestyle venues that capture the essence of the future.
          </p>
        </div>
      </div>
    </section>
  );
}
