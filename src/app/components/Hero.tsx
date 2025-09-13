"use client";

export default function Hero() {
  return (
    <section className="relative h-screen bg-white">
      {/* Sticky center hero text (pins while inside this section) */}
      <div className="sticky top-[50%] -translate-y-1/2 z-30 flex items-center justify-center pointer-events-none">
        <div className="relative text-center mix-blend-difference text-white">
          <h1 className="text-[150px] font-bold leading-none">
            Work. Life.
          </h1>

          {/* "Redefined" positioned relative to the heading — tweak left/top % if you want pixel-perfect */}
          <span
            className="absolute text-[80px] font-normal"
            style={{ left: "58%", top: "78%" }}
          >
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
