"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import {
  computeBudMorphGeometry,
  type ActiveBudCategoryId,
} from "@/components/lily-hub/LilyBud";
import {
  PETAL_TIP_RADIUS_SVG,
  type PetalCategoryId,
} from "@/components/lily-hub/LilyPetal";
import {
  MASTER_LILY_BUDS,
  MASTER_LILY_PETALS,
} from "@/components/lily-hub/MasterLilySVG";

const SVG_VIEWBOX_SPAN = 880;
const NEIGHBOR_PETAL_MAX_X_SVG = PETAL_TIP_RADIUS_SVG * Math.cos(Math.PI / 3);
const LOWER_PETAL_MAX_Y_SVG = PETAL_TIP_RADIUS_SVG * Math.sin(Math.PI / 3);
const DROOPED_BUD_APEX_Y_SVG = 405.7;

export interface KinematicTelemetry {
  mode: "center" | "petal-docked" | "bud-drooped";
  rotationDeg: number;
  visibleEdgePx: number;
  baseLilySizePx: number;
}

export function computeShortestAngleDelta(
  currentDeg: number,
  targetDeg: number
): number {
  const normalizedDelta =
    ((((targetDeg - currentDeg) % 360) + 540) % 360) - 180;
  if (Math.abs(normalizedDelta) < 0.001) return 0;
  return normalizedDelta;
}

function computeBaseLilySizePx(
  viewportWidth: number,
  viewportHeight: number
): number {
  const minDimension = Math.min(viewportWidth, viewportHeight);
  return Math.min(Math.round(minDimension * 0.86), 760);
}

function computeSafePetalTipPx(viewportWidth: number): number {
  if (viewportWidth >= 1440) return 90;
  if (viewportWidth >= 1024) return 84;
  if (viewportWidth >= 768) return 78;
  return 74;
}

function computeSafeBudHangPx(viewportHeight: number): number {
  if (viewportHeight >= 900) return 78;
  if (viewportHeight >= 740) return 74;
  return 68;
}

interface PetalDockPose {
  targetX: number;
  targetY: number;
  targetScale: number;
  safePetalTipPx: number;
}

function computePetalDockPose(
  viewportWidth: number,
  baseLilySizePx: number
): PetalDockPose {
  const pxPerSvgUnit = baseLilySizePx / SVG_VIEWBOX_SPAN;
  const safePetalTipPx = computeSafePetalTipPx(viewportWidth);

  const clearanceDiffSvg = PETAL_TIP_RADIUS_SVG - NEIGHBOR_PETAL_MAX_X_SVG;
  const minScaleForNeighborClearance =
    (safePetalTipPx + 26) / (clearanceDiffSvg * pxPerSvgUnit);
  const targetScale = Math.max(1.06, minScaleForNeighborClearance);

  const targetX =
    safePetalTipPx -
    viewportWidth / 2 -
    PETAL_TIP_RADIUS_SVG * pxPerSvgUnit * targetScale;

  return {
    targetX,
    targetY: 0,
    targetScale,
    safePetalTipPx,
  };
}

interface BudDroopDockPose {
  targetX: number;
  targetY: number;
  targetScale: number;
  safeBudHangPx: number;
}

function computeBudDroopDockPose(
  viewportHeight: number,
  baseLilySizePx: number
): BudDroopDockPose {
  const pxPerSvgUnit = baseLilySizePx / SVG_VIEWBOX_SPAN;
  const safeBudHangPx = computeSafeBudHangPx(viewportHeight);

  const stemClearanceBelowPetalsSvg =
    DROOPED_BUD_APEX_Y_SVG - LOWER_PETAL_MAX_Y_SVG;
  const minScaleForPetalClearance =
    (safeBudHangPx + 24) / (stemClearanceBelowPetalsSvg * pxPerSvgUnit);
  const targetScale = Math.max(1.18, minScaleForPetalClearance);

  const targetY =
    safeBudHangPx -
    viewportHeight / 2 -
    DROOPED_BUD_APEX_Y_SVG * pxPerSvgUnit * targetScale;

  return {
    targetX: 0,
    targetY,
    targetScale,
    safeBudHangPx,
  };
}

export function useLilyKinematics() {
  const lilyTransformRef = useRef<HTMLDivElement | null>(null);
  const lilyEntranceRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const entranceTweenRef = useRef<gsap.core.Tween | null>(null);

  const poseProxyRef = useRef({
    x: 0,
    y: 0,
    scale: 1,
    rotationDeg: 0,
    budDroopProgress: 0,
  });

  const activePetalIdRef = useRef<PetalCategoryId | null>(null);
  const activeBudIdRef = useRef<ActiveBudCategoryId | null>(null);
  const morphedBudCategoryRef = useRef<ActiveBudCategoryId | null>(null);
  const isTransitioningRef = useRef<boolean>(false);

  const [activePetalId, setActivePetalId] =
    useState<PetalCategoryId | null>(null);
  const [activeBudId, setActiveBudId] =
    useState<ActiveBudCategoryId | null>(null);
  const [settledBudDroop, setSettledBudDroop] = useState<number>(0);
  const [baseLilySizePx, setBaseLilySizePx] = useState<number>(680);
  const [telemetry, setTelemetry] = useState<KinematicTelemetry>({
    mode: "center",
    rotationDeg: 0,
    visibleEdgePx: 0,
    baseLilySizePx: 680,
  });

  const applyBudMorphToDom = useCallback(
    (budCategory: ActiveBudCategoryId | null, progress: number) => {
      const container = lilyTransformRef.current;
      if (!container || !budCategory) return;

      const budConfig = MASTER_LILY_BUDS.find(
        (bud) => bud.activeCategory === budCategory
      );
      if (!budConfig) return;

      const morph = computeBudMorphGeometry(budConfig, progress);

      const stemElements = container.querySelectorAll<SVGPathElement>(
        `[data-bud-stem="${budCategory}"], [data-bud-glow-stem="${budCategory}"], [data-bud-hit-stem="${budCategory}"]`
      );
      stemElements.forEach((pathEl) => {
        pathEl.setAttribute("d", morph.stemPathD);
      });

      const headElement = container.querySelector<SVGGElement>(
        `[data-bud-head="${budCategory}"]`
      );
      if (headElement) {
        headElement.setAttribute(
          "transform",
          `translate(${morph.tipX} ${morph.tipY}) rotate(${morph.headAngleDeg})`
        );
      }
    },
    []
  );

  const syncTransformToDom = useCallback(() => {
    const container = lilyTransformRef.current;
    if (!container) return;
    const pose = poseProxyRef.current;

    gsap.set(container, {
      x: pose.x,
      y: pose.y,
      scale: pose.scale,
      rotation: pose.rotationDeg,
      transformOrigin: "50% 50%",
    });
  }, []);

  useLayoutEffect(() => {
    syncTransformToDom();
    if (morphedBudCategoryRef.current) {
      applyBudMorphToDom(
        morphedBudCategoryRef.current,
        poseProxyRef.current.budDroopProgress
      );
    }
  });

  useEffect(() => {
    const initialSize = computeBaseLilySizePx(
      window.innerWidth,
      window.innerHeight
    );
    setBaseLilySizePx(initialSize);

    if (lilyEntranceRef.current) {
      entranceTweenRef.current = gsap.fromTo(
        lilyEntranceRef.current,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.85,
          ease: "sine.out",
          clearProps: "scale",
        }
      );
    }

    return () => {
      entranceTweenRef.current?.kill();
    };
  }, []);

  const returnToCenter = useCallback(() => {
    timelineRef.current?.kill();
    isTransitioningRef.current = true;

    const returningFromBud = morphedBudCategoryRef.current;
    const currentPose = poseProxyRef.current;
    const startSnapshot = { ...currentPose };

    activePetalIdRef.current = null;
    activeBudIdRef.current = null;
    setActivePetalId(null);
    setActiveBudId(null);
    setSettledBudDroop(0);

    const tl = gsap.timeline({
      onUpdate: () => {
        syncTransformToDom();
        if (returningFromBud) {
          applyBudMorphToDom(returningFromBud, currentPose.budDroopProgress);
        }
      },
      onComplete: () => {
        isTransitioningRef.current = false;
        if (returningFromBud) {
          applyBudMorphToDom(returningFromBud, 0);
          morphedBudCategoryRef.current = null;
        }
        setTelemetry((prev) => ({
          ...prev,
          mode: "center",
          rotationDeg: 0,
          visibleEdgePx: 0,
        }));
      },
    });

    // 0.16sn'lik ince nefes payı sayesinde kategori kartı önce yumuşakça erir, ardından zambak boşalan sahneye süzülür
    tl.fromTo(
      currentPose,
      startSnapshot,
      {
        x: 0,
        y: 0,
        scale: 1,
        rotationDeg: 0,
        budDroopProgress: 0,
        delay: 0.16,
        duration: returningFromBud ? 2.2 : 2.0,
        ease: "sine.inOut",
        immediateRender: false,
      }
    );

    timelineRef.current = tl;
  }, [applyBudMorphToDom, syncTransformToDom]);

  const handleSelectPetal = useCallback(
    (petalId: PetalCategoryId) => {
      if (
        activePetalIdRef.current !== null ||
        activeBudIdRef.current !== null
      ) {
        returnToCenter();
        return;
      }

      const petalConfig = MASTER_LILY_PETALS.find((p) => p.id === petalId);
      if (!petalConfig) return;

      timelineRef.current?.kill();
      isTransitioningRef.current = true;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const computedSize = computeBaseLilySizePx(viewportWidth, viewportHeight);
      setBaseLilySizePx(computedSize);

      const currentPose = poseProxyRef.current;
      const startSnapshot = { ...currentPose };

      const desiredNormalizedDeg = -petalConfig.baseAngleDeg;
      const deltaDeg = computeShortestAngleDelta(
        currentPose.rotationDeg,
        desiredNormalizedDeg
      );
      const targetRotationDeg = currentPose.rotationDeg + deltaDeg;
      const dockPose = computePetalDockPose(viewportWidth, computedSize);

      activePetalIdRef.current = petalId;
      activeBudIdRef.current = null;
      setActivePetalId(petalId);
      setActiveBudId(null);
      setTelemetry({
        mode: "petal-docked",
        rotationDeg: targetRotationDeg,
        visibleEdgePx: dockPose.safePetalTipPx,
        baseLilySizePx: computedSize,
      });

      const tl = gsap.timeline({
        onUpdate: syncTransformToDom,
        onComplete: () => {
          isTransitioningRef.current = false;
        },
      });

      tl.fromTo(
        currentPose,
        startSnapshot,
        {
          x: dockPose.targetX,
          y: dockPose.targetY,
          scale: dockPose.targetScale,
          rotationDeg: targetRotationDeg,
          budDroopProgress: 0,
          duration: deltaDeg === 0 ? 1.95 : 2.25,
          ease: "sine.inOut",
          immediateRender: true,
        }
      );

      timelineRef.current = tl;
    },
    [returnToCenter, syncTransformToDom]
  );

  const handleSelectBud = useCallback(
    (budCategory: ActiveBudCategoryId) => {
      if (
        activeBudIdRef.current !== null ||
        activePetalIdRef.current !== null
      ) {
        returnToCenter();
        return;
      }

      const budConfig = MASTER_LILY_BUDS.find(
        (bud) => bud.activeCategory === budCategory
      );
      if (!budConfig) return;

      timelineRef.current?.kill();
      isTransitioningRef.current = true;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const computedSize = computeBaseLilySizePx(viewportWidth, viewportHeight);
      setBaseLilySizePx(computedSize);

      const pxPerSvgUnit = computedSize / SVG_VIEWBOX_SPAN;
      const dockPose = computeBudDroopDockPose(viewportHeight, computedSize);
      const currentPose = poseProxyRef.current;
      const startSnapshot = { ...currentPose };

      activeBudIdRef.current = budCategory;
      activePetalIdRef.current = null;
      morphedBudCategoryRef.current = budCategory;
      setSettledBudDroop(0);
      setActiveBudId(budCategory);
      setActivePetalId(null);
      setTelemetry({
        mode: "bud-drooped",
        rotationDeg: 0,
        visibleEdgePx: dockPose.safeBudHangPx,
        baseLilySizePx: computedSize,
      });

      const focusPanX = -budConfig.idleCurve.p3x * pxPerSvgUnit * 0.42;
      const focusPanY = -budConfig.idleCurve.p3y * pxPerSvgUnit * 0.42;
      const zoomFocusScale = Math.max(1.26, dockPose.targetScale * 1.04);

      const tl = gsap.timeline({
        onUpdate: () => {
          syncTransformToDom();
          applyBudMorphToDom(budCategory, currentPose.budDroopProgress);
        },
        onComplete: () => {
          isTransitioningRef.current = false;
          setSettledBudDroop(1);
        },
      });

      tl.fromTo(
        currentPose,
        startSnapshot,
        {
          x: focusPanX,
          y: focusPanY,
          scale: zoomFocusScale,
          rotationDeg: 0,
          budDroopProgress: 0.38,
          duration: 0.95,
          ease: "sine.inOut",
          immediateRender: true,
        }
      );

      tl.to(
        currentPose,
        {
          x: dockPose.targetX,
          y: dockPose.targetY,
          scale: dockPose.targetScale,
          budDroopProgress: 1,
          duration: 1.65,
          ease: "sine.inOut",
        },
        "-=0.22"
      );

      timelineRef.current = tl;
    },
    [applyBudMorphToDom, returnToCenter, syncTransformToDom]
  );

  useEffect(() => {
    const handleWindowResize = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const nextBaseSize = computeBaseLilySizePx(viewportWidth, viewportHeight);
      setBaseLilySizePx(nextBaseSize);

      if (isTransitioningRef.current || timelineRef.current?.isActive()) {
        return;
      }

      const currentPose = poseProxyRef.current;

      if (activePetalIdRef.current !== null) {
        const dockPose = computePetalDockPose(viewportWidth, nextBaseSize);
        currentPose.x = dockPose.targetX;
        currentPose.y = dockPose.targetY;
        currentPose.scale = dockPose.targetScale;
        syncTransformToDom();
        setTelemetry((prev) => ({
          ...prev,
          visibleEdgePx: dockPose.safePetalTipPx,
          baseLilySizePx: nextBaseSize,
        }));
      } else if (activeBudIdRef.current !== null) {
        const dockPose = computeBudDroopDockPose(viewportHeight, nextBaseSize);
        currentPose.x = dockPose.targetX;
        currentPose.y = dockPose.targetY;
        currentPose.scale = dockPose.targetScale;
        syncTransformToDom();
        applyBudMorphToDom(
          activeBudIdRef.current,
          currentPose.budDroopProgress
        );
        setTelemetry((prev) => ({
          ...prev,
          visibleEdgePx: dockPose.safeBudHangPx,
          baseLilySizePx: nextBaseSize,
        }));
      }
    };

    window.addEventListener("resize", handleWindowResize);
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, [applyBudMorphToDom, syncTransformToDom]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  return {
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
  };
}