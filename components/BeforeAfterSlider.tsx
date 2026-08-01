"use client";

import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

type BeforeAfterSliderProps = {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
};

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before image",
  afterAlt = "After image",
}: BeforeAfterSliderProps) {
  if (!beforeSrc || !afterSrc) {
    return null;
  }

  return (
    <section className="rounded-xl overflow-hidden border border-border bg-surface p-6 shadow-sm">
      <div className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
        Before / After Comparison
      </div>
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={beforeSrc} alt={beforeAlt} />}
        itemTwo={<ReactCompareSliderImage src={afterSrc} alt={afterAlt} />}
        className="rounded-xl"
      />
    </section>
  );
}
