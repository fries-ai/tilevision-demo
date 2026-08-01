"use client";

export default function HeroSection() {
  return (
    <section className="bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              TileVision Demo
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Preview different tile styles in a living room before making a decision.
            </p>
            <button
              type="button"
              onClick={() => {
                const target = document.getElementById("tile-demo-section");
                target?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Try Demo
            </button>
          </div>
          <div className="h-64 sm:h-80 lg:h-96 rounded-xl border border-border bg-surface" />
        </div>
      </div>
    </section>
  );
}
