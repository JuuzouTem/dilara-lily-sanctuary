"use client";

import { useState } from "react";
import { Eye, Palette } from "lucide-react";
import SurrealGalleryCanvas from "./SurrealGalleryCanvas";
import SurrealSketchbook from "./SurrealSketchbook";

export default function Petal3SurrealArt() {
  const [activeStudioTab, setActiveStudioTab] = useState<
    "gallery" | "sketchbook"
  >("gallery");

  return (
    <div className="sanctuary-glass relative max-h-[88dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
            3. Taç Yaprak · Yaşayan Sürreal Anatomi Galerisi
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Bakışın, Sözün ve Eskizin Aynası
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveStudioTab("gallery")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
              activeStudioTab === "gallery"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Yaşayan Galeri & X-Ray
          </button>

          <button
            type="button"
            onClick={() => setActiveStudioTab("sketchbook")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
              activeStudioTab === "sketchbook"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Palette className="h-3.5 w-3.5" />
            Sürreal Eskiz Defteri
          </button>
        </div>
      </div>

      <div className="mt-5">
        {activeStudioTab === "gallery" ? (
          <SurrealGalleryCanvas />
        ) : (
          <SurrealSketchbook />
        )}
      </div>
    </div>
  );
}