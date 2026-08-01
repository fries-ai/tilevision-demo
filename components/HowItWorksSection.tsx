export default function HowItWorksSection() {
  return (
    <section className="bg-surface text-foreground">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            How it works
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore tile options with confidence.
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background p-6 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold">Choose a tile</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Pick one of the four tile styles to preview in the room.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold">Generate preview</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Use the demo preview to see how the selection looks in the space.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold">Compare options</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Review the preview and decide on the best tile for the room.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
