"use client";
import { useEffect, useRef, useState } from "react";

function clipInset(wrapperRect: DOMRect, targetRect: DOMRect) {
  const intersects =
    Math.min(wrapperRect.right, targetRect.right) - Math.max(wrapperRect.left, targetRect.left) > 0 &&
    Math.min(wrapperRect.bottom, targetRect.bottom) - Math.max(wrapperRect.top, targetRect.top) > 0;
  if (!intersects) return `${wrapperRect.height}px ${wrapperRect.width}px ${wrapperRect.height}px ${wrapperRect.width}px`;
  const top = Math.max(0, targetRect.top - wrapperRect.top);
  const bottom = Math.max(0, wrapperRect.bottom - targetRect.bottom);
  const left = Math.max(0, targetRect.left - wrapperRect.left);
  const right = Math.max(0, wrapperRect.right - targetRect.right);
  return `${top}px ${right}px ${bottom}px ${left}px`;
}

export default function Hero() {
  const h1Wrap = useRef<HTMLDivElement>(null);
  const spanWrap = useRef<HTMLDivElement>(null);
  const pWrap = useRef<HTMLDivElement>(null);

  const [h1Clip, setH1Clip] = useState("9999px 9999px 9999px 9999px");
  const [spanClip, setSpanClip] = useState("9999px 9999px 9999px 9999px");
  const [pClip, setPClip] = useState("9999px 9999px 9999px 9999px");

  useEffect(() => {
    const imageSection = document.getElementById("image-section");
    if (!imageSection) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const tRect = imageSection.getBoundingClientRect();
      if (h1Wrap.current) setH1Clip(clipInset(h1Wrap.current.getBoundingClientRect(), tRect));
      if (spanWrap.current) setSpanClip(clipInset(spanWrap.current.getBoundingClientRect(), tRect));
      if (pWrap.current) setPClip(clipInset(pWrap.current.getBoundingClientRect(), tRect));
    };
    const onScrollResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollResize, { passive: true });
    window.addEventListener("resize", onScrollResize);
    const ro = new ResizeObserver(onScrollResize);
    ro.observe(imageSection);

    return () => {
      window.removeEventListener("scroll", onScrollResize);
      window.removeEventListener("resize", onScrollResize);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="hero-section" className="relative h-screen bg-white">
      <div className="fixed left-0 top-1/2 -translate-y-1/2 w-full z-30 flex items-center justify-center pointer-events-none">
        <div className="relative text-center">
          {/* H1 layered */}
          <div ref={h1Wrap} className="relative inline-block align-top">
            {/* Sizer (keeps layout, invisible) */}
            <h1 className="text-[150px] font-bold leading-none text-transparent select-none">Work. Life.</h1>
            {/* Base black */}
            <h1 className="text-[150px] font-bold leading-none text-black absolute inset-0 pointer-events-none">Work. Life.</h1>
            {/* Overlap white clipped */}
            <h1
              aria-hidden
              className="text-[150px] font-bold leading-none text-white absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(${h1Clip})` }}
            >
              Work. Life.
            </h1>
          </div>

          {/* Redefined layered, positioned */}
          <div ref={spanWrap} className="relative inline-block" style={{ position: "absolute", left: "58%", top: "78%", transform: "translate(-50%, -50%)" }}>
            <span className="text-[80px] font-normal text-transparent select-none">Redefined</span>
            <span className="text-[80px] font-normal text-black absolute inset-0 pointer-events-none">Redefined</span>
            <span aria-hidden className="text-[80px] font-normal text-white absolute inset-0 pointer-events-none" style={{ clipPath: `inset(${spanClip})` }}>
              Redefined
            </span>
          </div>

          {/* Paragraph layered */}
          <div ref={pWrap} className="relative max-w-lg mx-auto mt-10">
            <p className="text-md font-semibold leading-relaxed text-transparent select-none">
              Workspaces your team looks forward to. <br />
              Lifestyle venues that capture the essence of the future.
            </p>
            <p className="text-md font-semibold leading-relaxed text-gray-700 absolute inset-0 pointer-events-none">
              Workspaces your team looks forward to. <br />
              Lifestyle venues that capture the essence of the future.
            </p>
            <p aria-hidden className="text-md font-semibold leading-relaxed text-white absolute inset-0 pointer-events-none" style={{ clipPath: `inset(${pClip})` }}>
              Workspaces your team looks forward to. <br />
              Lifestyle venues that capture the essence of the future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
