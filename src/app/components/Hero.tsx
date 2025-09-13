"use client";

export default function Hero() {
  return (
    <section id="hero-section" className="relative h-screen bg-white">
      {/* Fixed overlay so it can overlap the next image section */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 w-full z-30 flex items-center justify-center pointer-events-none">
        {/* Per-pixel contrast: only the parts over dark image go light, others stay dark */}
        <div className="relative text-center mix-blend-difference text-white">
          <h1 className="text-[150px] font-bold leading-none">Work. Life.</h1>
          <span className="absolute text-[80px] font-normal" style={{ left: "58%", top: "78%" }}>
            Redefined
          </span>
          <p className="mt-10 max-w-lg text-md font-semibold leading-relaxed mx-auto">
            Workspaces your team looks forward to. <br />
            Lifestyle venues that capture the essence of the future.
          </p>
        </div>
      </div>
    </section>
  );
}
