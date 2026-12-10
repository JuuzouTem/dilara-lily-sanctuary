"use client";

import { useEffect, useState } from "react";
import AmbientPollenBg from "@/components/lily-hub/AmbientPollenBg";
import type { ActiveBudCategoryId } from "@/components/lily-hub/LilyBud";
import LilyCameraStage from "@/components/lily-hub/LilyCameraStage";
import SoundController from "@/components/shared/SoundController";
import { PHYGITAL_GIFT_CONFIG } from "@/data/dilaraPersonalData";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

export default function SanctuaryHubPage() {
  const [isCategoryOpen, setIsCategoryOpen] = useState<boolean>(false);
  const [autoOpenBud, setAutoOpenBud] =
    useState<ActiveBudCategoryId | null>(null);

  const isNightlightMode = useSanctuaryStore((s) => s.isNightlightMode);
  const unlockMoonlightSeal = useSanctuaryStore((s) => s.unlockMoonlightSeal);
  const unlockGuildFounderSeal = useSanctuaryStore(
    (s) => s.unlockGuildFounderSeal
  );

  // KURAL #4: Fiziksel hediyelerdeki QR kod URL sorgularını otomatik yakalar ve kilitleri açar
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const budParam = params.get("bud");
    const unlockParam = params.get("unlock");
    const hostParam = params.get("host");

    if (budParam === "song") {
      if (
        unlockParam?.toLowerCase() ===
        PHYGITAL_GIFT_CONFIG.songQrUnlockParam.toLowerCase()
      ) {
        unlockMoonlightSeal();
      }
      setAutoOpenBud("song");
      window.history.replaceState({}, "", "/");
    } else if (budParam === "game") {
      if (
        hostParam?.toUpperCase() ===
        PHYGITAL_GIFT_CONFIG.gameQrHostParam.toUpperCase()
      ) {
        unlockGuildFounderSeal();
      }
      setAutoOpenBud("game");
      window.history.replaceState({}, "", "/");
    }
  }, [unlockGuildFounderSeal, unlockMoonlightSeal]);

  return (
    <main className="relative h-dvh w-dvw overflow-hidden bg-obsidian select-none">
      <AmbientPollenBg
        isNightlightMode={isNightlightMode}
        isCategoryOpen={isCategoryOpen}
      />
      <LilyCameraStage
        initialAutoBud={autoOpenBud}
        onCategoryStateChange={setIsCategoryOpen}
      />
      <SoundController />
    </main>
  );
}