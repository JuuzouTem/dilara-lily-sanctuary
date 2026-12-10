"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MasterLilySVG, {
  MASTER_LILY_BUDS,
  MASTER_LILY_PETALS,
  type HoverWhisperDescriptor,
} from "./MasterLilySVG";
import type { ActiveBudCategoryId } from "./LilyBud";
import { useLilyKinematics } from "@/hooks/useLilyKinematics";
import Petal1BLRacing from "@/components/petals/Petal1BLRacing";
import Petal2HobbyLoom from "@/components/petals/Petal2HobbyLoom";
import Petal3SurrealArt from "@/components/petals/Petal3SurrealArt";
import Petal4Story0314 from "@/components/petals/Petal4Story0314";
import Petal5AnimeRelics from "@/components/petals/Petal5AnimeRelics";
import Petal6ButterflyVault from "@/components/petals/Petal6ButterflyVault";
import Bud1AstralVinyl from "@/components/buds/Bud1AstralVinyl";
import Bud2EmeraldGuild from "@/components/buds/Bud2EmeraldGuild";

export interface LilyCameraStageProps {
  initialAutoBud?: ActiveBudCategoryId | null;
  onCategoryStateChange?: (isOpen: boolean) => void;
}

export default function LilyCameraStage({
  initialAutoBud = null,
  onCategoryStateChange,
}: LilyCameraStageProps) {
  const [hoverWhisper, setHoverWhisper] =
    useState<HoverWhisperDescriptor | null>(null);
  const hasAutoOpenedRef = useRef<boolean>(false);

  const {
    lilyTransformRef,
    lilyEntranceRef,
    baseLilySizePx,
    activePetalId,
    activeBudId,
    settledBudDroop,
    telemetry,
    handleSelectPetal,
    handleSelectBud,
    returnToCenter,
  } = useLilyKinematics();

  const isAnyCategoryOpen = activePetalId !== null || activeBudId !== null;

  useEffect(() => {
    onCategoryStateChange?.(isAnyCategoryOpen);
  }, [isAnyCategoryOpen, onCategoryStateChange]);

  useEffect(() => {
    if (!initialAutoBud || hasAutoOpenedRef.current) return;
    hasAutoOpenedRef.current = true;

    const timerId = window.setTimeout(() => {
      handleSelectBud(initialAutoBud);
    }, 900);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [handleSelectBud, initialAutoBud]);

  useEffect(() => {
    if (!isAnyCategoryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        returnToCenter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAnyCategoryOpen, returnToCenter]);

  const selectedPetalConfig = activePetalId
    ? MASTER_LILY_PETALS.find((p) => p.id === activePetalId) ?? null
    : null;

  const selectedBudConfig = activeBudId
    ? MASTER_LILY_BUDS.find((b) => b.activeCategory === activeBudId) ?? null
    : null;

  return (
    <div className="relative flex h-dvh w-dvw items-center justify-center overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
        <div
          ref={lilyTransformRef}
          className="pointer-events-none relative flex items-center justify-center will-change-transform"
        >
          <div
            ref={lilyEntranceRef}
            style={{
              width: `${baseLilySizePx}px`,
              height: `${baseLilySizePx}px`,
            }}
            className="pointer-events-none relative flex items-center justify-center"
          >
            <MasterLilySVG
              activePetalId={activePetalId}
              activeBudId={activeBudId}
              budDroopProgress={settledBudDroop}
              onSelectPetal={handleSelectPetal}
              onSelectBud={handleSelectBud}
              onWhisperChange={setHoverWhisper}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedPetalConfig && (
          <motion.div
            key="petal-dock-hint"
            initial={{ opacity: 0, x: -12 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { duration: 0.75, delay: 1.45, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              x: -10,
              transition: { duration: 0.32, delay: 0, ease: "easeInOut" },
            }}
            style={{ top: "18px", left: "18px" }}
            className="pointer-events-none fixed z-30 flex items-center gap-2"
          >
            <span className="rounded-full border border-bioluminescent/25 bg-obsidian/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-bioluminescent/80 uppercase backdrop-blur-md">
              ← Sol Yaprak Ucuna Dokun · Merkeze Dön
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedBudConfig && (
          <motion.div
            key="bud-droop-hint"
            initial={{ opacity: 0, y: -10 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.75, delay: 1.75, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              y: -10,
              transition: { duration: 0.32, delay: 0, ease: "easeInOut" },
            }}
            style={{ top: `${telemetry.visibleEdgePx + 8}px` }}
            className="pointer-events-none fixed left-1/2 z-30 flex -translate-x-1/2 items-center gap-2"
          >
            <span className="rounded-full border border-champagne-gold/30 bg-obsidian/75 px-3 py-0.5 font-mono text-[10px] tracking-[0.2em] text-champagne-gold/85 uppercase backdrop-blur-md">
              ↑ Tomurcuğa Dokun · Merkeze Dön
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bulanıklaştırma (blur) olmadan saf GPU opacity + translate geçişi */}
      <AnimatePresence mode="wait">
        {selectedPetalConfig && (
          <motion.section
            key={`stage-petal-${selectedPetalConfig.id}`}
            initial={{ opacity: 0, x: 22 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: {
                duration: 0.85,
                delay: 1.05,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            exit={{
              opacity: 0,
              x: 16,
              transition: {
                duration: 0.45,
                delay: 0,
                ease: [0.4, 0, 0.2, 1],
              },
            }}
            className="fixed inset-0 z-20 flex items-center justify-center py-6 pr-4 pl-[98px] sm:pr-8 sm:pl-[124px] lg:pl-[148px] will-change-[opacity,transform]"
          >
            {selectedPetalConfig.id === "bl" && <Petal1BLRacing />}
            {selectedPetalConfig.id === "hobby" && <Petal2HobbyLoom />}
            {selectedPetalConfig.id === "drawing" && <Petal3SurrealArt />}
            {selectedPetalConfig.id === "book" && <Petal4Story0314 />}
            {selectedPetalConfig.id === "anime" && <Petal5AnimeRelics />}
            {selectedPetalConfig.id === "butterfly" && <Petal6ButterflyVault />}
          </motion.section>
        )}

        {selectedBudConfig && (
          <motion.section
            key={`stage-bud-${selectedBudConfig.id}`}
            initial={{ opacity: 0, y: 22 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.85,
                delay: 1.35,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            exit={{
              opacity: 0,
              y: 16,
              transition: {
                duration: 0.45,
                delay: 0,
                ease: [0.4, 0, 0.2, 1],
              },
            }}
            className="fixed inset-0 z-20 flex items-center justify-center px-4 pt-[112px] pb-6 sm:px-8 sm:pt-[122px] will-change-[opacity,transform]"
          >
            {selectedBudConfig.activeCategory === "song" ? (
              <Bud1AstralVinyl />
            ) : (
              <Bud2EmeraldGuild />
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-7 left-1/2 z-20 -translate-x-1/2 transition-all duration-700 ${
          hoverWhisper && !isAnyCategoryOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-2 opacity-0"
        }`}
      >
        {hoverWhisper && (
          <div className="sanctuary-glass rounded-full px-6 py-2.5 text-center">
            <span
              className={`font-mono text-[10px] tracking-[0.24em] uppercase ${
                hoverWhisper.isStarredPhygital
                  ? "text-champagne-gold"
                  : "text-bioluminescent"
              }`}
            >
              {hoverWhisper.badge}
            </span>
            <span className="mx-2.5 text-moonlight-silver/30">·</span>
            <span className="font-serif text-lg italic text-lily-ivory">
              {hoverWhisper.title}
            </span>
            <span className="ml-2.5 hidden font-sans text-xs text-moonlight-silver/65 sm:inline">
              — {hoverWhisper.subtitle}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}