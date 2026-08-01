"use client";

import { useState } from "react";
import { demoTiles, beforeImage } from "../data/demo-data";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function TileDemo() {
  const [selectedTileId, setSelectedTileId] = useState(demoTiles[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageId, setGeneratedImageId] = useState<string | null>(null);

  const selectedTile = demoTiles.find((tile) => tile.id === selectedTileId) ?? demoTiles[0];
  const beforeSrc = beforeImage;
  const afterSrc = selectedTile.resultImage;

  const previewLabel = isGenerating
    ? "Generating AI Preview..."
    : generatedImageId
    ? `Result Preview: ${demoTiles.find((tile) => tile.id === generatedImageId)?.name ?? "Preview"}`
    : "Living room preview";

  const onGenerate = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGeneratedImageId(null);
    setTimeout(() => {
      setGeneratedImageId(selectedTileId);
      setIsGenerating(false);
    }, 1800);
  };

  return (
    <section id="tile-demo-section" className="bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                    Selected tile
                  </p>
                  <p className="mt-2 text-xl font-semibold">{selectedTile.name}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {demoTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      setSelectedTileId(tile.id);
                      setGeneratedImageId(null);
                    }}
                    disabled={isGenerating}
                    className={`rounded-xl border p-5 text-center transition hover:shadow-sm ${
                      tile.id === selectedTileId
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background"
                    }`}
                  >
                    <p className="font-semibold">{tile.name}</p>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={onGenerate}
              disabled={isGenerating}
              className={`inline-flex rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground ${
                isGenerating ? "bg-muted opacity-50 cursor-not-allowed" : "bg-primary"
              }`}
            >
              {isGenerating ? "Generating..." : "Generate Preview"}
            </button>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              {previewLabel}
            </div>
            {isGenerating ? (
              <div className="flex h-80 items-center justify-center rounded-xl border border-border bg-background text-sm text-muted overflow-hidden">
                <div className="space-y-2 text-center">
                  <div className="h-4 w-4 animate-spin rounded-full border border-current border-t-transparent" />
                  <p>Generating AI Preview...</p>
                  <p className="text-xs">This usually takes a few seconds.</p>
                </div>
              </div>
            ) : generatedImageId ? (
              <div className="overflow-hidden rounded-xl shadow-sm">
                <BeforeAfterSlider
                  beforeSrc={beforeSrc}
                  afterSrc={afterSrc}
                  beforeAlt="Before room"
                  afterAlt="After room"
                />
              </div>
            ) : (
              <div className="flex h-80 items-center justify-center rounded-xl border border-border bg-background text-sm text-muted">
                <p className="text-center">Select a tile and generate preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
