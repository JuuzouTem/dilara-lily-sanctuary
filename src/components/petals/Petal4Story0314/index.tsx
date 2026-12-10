"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MutableRefObject,
} from "react";
import {
  BookMarked,
  Clock,
  Eye,
  Feather,
  GitBranch,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";
import DynamicWattpadCover from "./DynamicWattpadCover";
import { ALL_STORY_0314_NODES, STORY_0314_ENDINGS } from "./story0314Part2";
import type {
  AuthorMoodTheme,
  BranchingAuthorChoice,
  GhostBackspaceMoment,
  MarginReaderComment,
  StoryEndingId,
  StoryNodeId,
} from "./story0314Types";

type GhostPhase = "typing-secret" | "hesitating" | "deleting" | "sent-cold";

interface ActiveCommentThread {
  paragraphId: string;
  excerptTitle: string;
  builtInComments: readonly MarginReaderComment[];
}

interface PathHistoryStep {
  nodeId: StoryNodeId;
  chosenChoice: BranchingAuthorChoice | null;
}

/**
 * Her harfte yeni AudioContext açmak yerine TEK paylaşımlı AudioContext üzerinden
 * sıfır gecikmeyle hafif daktilo/silme tıkırtısı üretir.
 */
function triggerSharedKeyClick(
  sharedCtxRef: MutableRefObject<AudioContext | null>,
  isMuted: boolean,
  isDeleteKey: boolean
): void {
  if (isMuted || typeof window === "undefined") return;

  try {
    if (!sharedCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      sharedCtxRef.current = new AudioCtx();
    }

    const ctx = sharedCtxRef.current;
    if (ctx.state === "suspended") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(isDeleteKey ? 290 : 520, now);
    osc.frequency.exponentialRampToValueAtTime(
      isDeleteKey ? 170 : 340,
      now + 0.028
    );

    gain.gain.setValueAtTime(0.026, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  } catch {
    // Ses izni kısıtlıysa sessiz devam et
  }
}

interface GhostBackspaceBubbleProps {
  moment: GhostBackspaceMoment;
  sharedAudioCtxRef: MutableRefObject<AudioContext | null>;
  initialDelayMs: number;
  isMuted: boolean;
  isCaught: boolean;
  onCatchConfession: (momentId: string) => void;
  onOpenComments: (thread: ActiveCommentThread) => void;
  customCommentCount: number;
}

const GhostBackspaceBubble = memo(function GhostBackspaceBubble({
  moment,
  sharedAudioCtxRef,
  initialDelayMs,
  isMuted,
  isCaught,
  onCatchConfession,
  onOpenComments,
  customCommentCount,
}: GhostBackspaceBubbleProps) {
  const [phase, setPhase] = useState<GhostPhase>("typing-secret");
  const [visibleDraft, setVisibleDraft] = useState<string>("");
  const [replayNonce, setReplayNonce] = useState<number>(0);

  const isMutedRef = useRef<boolean>(isMuted);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    let timerId = 0;
    let charIndex = 0;
    const secretText = moment.deletedConfession;

    setPhase("typing-secret");
    setVisibleDraft("");

    const typeNextChar = () => {
      charIndex += 1;
      setVisibleDraft(secretText.slice(0, charIndex));
      if (charIndex % 4 === 0) {
        triggerSharedKeyClick(sharedAudioCtxRef, isMutedRef.current, false);
      }

      if (charIndex < secretText.length) {
        timerId = window.setTimeout(typeNextChar, 38);
      } else {
        setPhase("hesitating");
        timerId = window.setTimeout(startDeletingChar, 1650);
      }
    };

    const startDeletingChar = () => {
      setPhase("deleting");
      const deleteStep = () => {
        charIndex -= 2;
        if (charIndex > 0) {
          setVisibleDraft(secretText.slice(0, charIndex));
          if (charIndex % 6 === 0) {
            triggerSharedKeyClick(sharedAudioCtxRef, isMutedRef.current, true);
          }
          timerId = window.setTimeout(deleteStep, 26);
        } else {
          setVisibleDraft("");
          setPhase("sent-cold");
        }
      };
      deleteStep();
    };

    const startWait = replayNonce > 0 ? 250 : initialDelayMs;
    timerId = window.setTimeout(typeNextChar, startWait);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [initialDelayMs, moment.deletedConfession, replayNonce, sharedAudioCtxRef]);

  const totalComments = moment.marginComments.length + customCommentCount;

  return (
    <div className="rounded-2xl border border-bioluminescent/25 bg-obsidian/85 p-4 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-bioluminescent animate-pulse" />
          <span className="font-mono text-[11px] font-semibold text-jade-mist">
            {moment.senderName}
          </span>
          <span className="font-mono text-[10px] text-moonlight-silver/45">
            {moment.timeLabel} ·{" "}
            {phase === "typing-secret"
              ? "yazıyor..."
              : phase === "hesitating"
                ? "duraksadı..."
                : phase === "deleting"
                  ? "siliyor..."
                  : "söylendi"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {phase !== "sent-cold" && !isCaught && (
            <button
              type="button"
              onClick={() => onCatchConfession(moment.id)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-champagne-gold bg-champagne-gold/20 px-3 py-0.5 font-mono text-[10px] font-medium text-champagne-gold animate-pulse hover:bg-champagne-gold/30"
            >
              <Eye className="h-3 w-3" />
              Silinen İtirafı Yakala!
            </button>
          )}

          {phase === "sent-cold" && (
            <button
              type="button"
              onClick={() => setReplayNonce((n) => n + 1)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/15 bg-forest-deep/70 px-2.5 py-0.5 font-mono text-[10px] text-moonlight-silver/75 hover:text-lily-ivory"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Taslağı Geri Sar
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              onOpenComments({
                paragraphId: moment.id,
                excerptTitle: `${moment.senderName}`,
                builtInComments: moment.marginComments,
              })
            }
            className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-bioluminescent/35 bg-bioluminescent/15 px-2.5 py-0.5 font-mono text-[10px] text-bioluminescent hover:bg-bioluminescent/25"
          >
            💬 {totalComments}
          </button>
        </div>
      </div>

      {/* Sabit min-h-[64px] ile satır sararken sayfa sıçraması/reflow yapmaz */}
      <div className="mt-3 min-h-[64px] rounded-xl border border-white/10 bg-forest-deep/65 px-3.5 py-2.5">
        {phase !== "sent-cold" ? (
          <p
            className={`font-mono text-xs leading-relaxed ${
              phase === "deleting"
                ? "text-rose-300/80 line-through"
                : "text-champagne-gold"
            }`}
          >
            {visibleDraft}
            <span className="ml-0.5 inline-block h-3.5 w-[2px] bg-champagne-gold align-middle animate-pulse" />
          </p>
        ) : (
          <p className="font-sans text-sm text-lily-ivory">
            “{moment.actuallySentText}”
          </p>
        )}
      </div>

      {isCaught && (
        <div className="mt-2.5 rounded-xl border border-champagne-gold/35 bg-champagne-gold/10 px-3 py-2">
          <span className="block font-mono text-[9px] tracking-[0.2em] text-champagne-gold uppercase">
            ✓ Yakalanan Silinmiş İtiraf (İlerleyen perdeleri etkiler):
          </span>
          <p className="mt-0.5 font-serif text-sm italic text-lily-ivory">
            “{moment.deletedConfession}”
          </p>
        </div>
      )}
    </div>
  );
});

export default function Petal4Story0314() {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const toggleAudioMuted = useSanctuaryStore((s) => s.toggleAudioMuted);
  const readerMarginComments = useSanctuaryStore((s) => s.readerMarginComments);
  const addReaderMarginComment = useSanctuaryStore(
    (s) => s.addReaderMarginComment
  );

  // Tüm perde baloncukları için tek bir hafif AudioContext (Yaprak kapanınca temizlenir)
  const sharedKeyAudioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (sharedKeyAudioCtxRef.current) {
        void sharedKeyAudioCtxRef.current.close();
        sharedKeyAudioCtxRef.current = null;
      }
    };
  }, []);

  const [activeView, setActiveView] = useState<"scene" | "cover">("scene");

  const [pathHistory, setPathHistory] = useState<PathHistoryStep[]>([
    { nodeId: "act1-root", chosenChoice: null },
  ]);
  const [earnedEndingId, setEarnedEndingId] = useState<StoryEndingId | null>(
    null
  );
  const [discoveredEndingIds, setDiscoveredEndingIds] = useState<
    StoryEndingId[]
  >([]);
  const [caughtMomentIds, setCaughtMomentIds] = useState<string[]>([]);

  const [activeCommentThread, setActiveCommentThread] =
    useState<ActiveCommentThread | null>(null);
  const [newCommentDraft, setNewCommentDraft] = useState<string>("");

  const latestChoice =
    [...pathHistory].reverse().find((step) => step.chosenChoice !== null)
      ?.chosenChoice ?? null;

  const dominantMood: AuthorMoodTheme =
    latestChoice?.moodTheme ?? "gold-confession";

  const handleCatchConfession = useCallback((momentId: string) => {
    setCaughtMomentIds((prev) =>
      prev.includes(momentId) ? prev : [...prev, momentId]
    );
  }, []);

  const handleSelectBranchChoice = (
    stepIndexInHistory: number,
    choice: BranchingAuthorChoice
  ) => {
    if (sharedKeyAudioCtxRef.current?.state === "suspended") {
      void sharedKeyAudioCtxRef.current.resume();
    }

    setPathHistory((prev) => {
      const truncated = prev.slice(0, stepIndexInHistory + 1);
      truncated[stepIndexInHistory] = {
        nodeId: truncated[stepIndexInHistory]!.nodeId,
        chosenChoice: choice,
      };

      if (choice.nextNodeId) {
        truncated.push({
          nodeId: choice.nextNodeId,
          chosenChoice: null,
        });
      }
      return truncated;
    });

    if (choice.endingId) {
      setEarnedEndingId(choice.endingId);
      setDiscoveredEndingIds((prev) =>
        prev.includes(choice.endingId!) ? prev : [...prev, choice.endingId!]
      );
    } else {
      setEarnedEndingId(null);
    }
  };

  const handleRestartStory = () => {
    setPathHistory([{ nodeId: "act1-root", chosenChoice: null }]);
    setEarnedEndingId(null);
    setActiveView("scene");
  };

  const handleSubmitReaderComment = (event: FormEvent) => {
    event.preventDefault();
    if (!activeCommentThread) return;
    const trimmed = newCommentDraft.trim();
    if (!trimmed) return;

    addReaderMarginComment(activeCommentThread.paragraphId, trimmed);
    setNewCommentDraft("");
  };

  const earnedEnding = earnedEndingId
    ? STORY_0314_ENDINGS[earnedEndingId]
    : null;

  const completedChoicesCount = pathHistory.filter(
    (s) => s.chosenChoice !== null
  ).length;

  const activeCustomComments = activeCommentThread
    ? readerMarginComments[activeCommentThread.paragraphId] ?? []
    : [];

  return (
    <div className="sanctuary-glass relative max-h-[88dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.26em] text-champagne-gold uppercase">
            <Clock className="h-3 w-3 text-bioluminescent" />
            4. Taç Yaprak · 5 Perdelik Dallanan Gece Kurgusu
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Saat 03:14 — Seçimlerle Değişen Kader Ağı
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveView("scene")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeView === "scene"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70"
            }`}
          >
            <Feather className="h-3.5 w-3.5" />5 Perde Kurgu (
            {pathHistory.length}/5)
          </button>

          <button
            type="button"
            onClick={() => setActiveView("cover")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeView === "cover"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70"
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            Kitap Kapağın ({discoveredEndingIds.length}/6 Son)
          </button>

          <button
            type="button"
            onClick={handleRestartStory}
            title="Baştan Farklı Rota Dene"
            className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian/70 px-3 py-1.5 font-mono text-[11px] text-moonlight-silver/80 hover:text-lily-ivory"
          >
            <RotateCcw className="h-3 w-3" />
            Baştan Yaz
          </button>

          <button
            type="button"
            onClick={toggleAudioMuted}
            aria-label={isAudioMuted ? "Sesi Aç" : "Sesi Kapat"}
            className="cursor-pointer rounded-full border border-white/15 bg-obsidian/70 p-2 text-moonlight-silver/80 hover:text-lily-ivory"
          >
            {isAudioMuted ? (
              <VolumeX className="h-4 w-4 text-rose-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-bioluminescent" />
            )}
          </button>
        </div>
      </div>

      {activeView === "scene" ? (
        <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div
            className={
              activeCommentThread
                ? "space-y-6 lg:col-span-7"
                : "space-y-6 lg:col-span-12"
            }
          >
            {pathHistory.map((step, stepIndex) => {
              const node = ALL_STORY_0314_NODES[step.nodeId];
              if (!node) return null;

              const prevNodeId =
                stepIndex > 0 ? pathHistory[stepIndex - 1]?.nodeId : undefined;
              const bridgeParagraph =
                prevNodeId && node.bridgeByPreviousNode
                  ? node.bridgeByPreviousNode[prevNodeId]
                  : undefined;

              const showCaughtBonus =
                node.caughtConfessionBonus &&
                caughtMomentIds.length >=
                  node.caughtConfessionBonus.minCaughtRequired;

              return (
                <div
                  key={`${step.nodeId}-${stepIndex}`}
                  className="space-y-4 rounded-3xl border border-bioluminescent/20 bg-obsidian/65 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
                        <GitBranch className="h-3 w-3 text-champagne-gold" />
                        {node.chapterTitle}
                      </span>
                      <p className="font-mono text-[10px] text-moonlight-silver/55">
                        {node.timeStamp}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 bg-forest-deep/80 px-3 py-0.5 font-mono text-[10px] text-champagne-gold">
                      Perde {node.actNumber} / 5
                    </span>
                  </div>

                  {bridgeParagraph && (
                    <p className="rounded-2xl border-l-2 border-champagne-gold bg-forest-deep/55 px-4 py-2.5 font-serif text-base italic leading-relaxed text-jade-mist">
                      {bridgeParagraph}
                    </p>
                  )}

                  {node.paragraphs.map((pBlock) => {
                    const count =
                      pBlock.comments.length +
                      (readerMarginComments[pBlock.id]?.length ?? 0);
                    return (
                      <div
                        key={pBlock.id}
                        className="flex items-start justify-between gap-3"
                      >
                        <p className="font-serif text-lg leading-relaxed text-lily-ivory/95">
                          {pBlock.text}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveCommentThread({
                              paragraphId: pBlock.id,
                              excerptTitle: node.chapterTitle,
                              builtInComments: pBlock.comments,
                            })
                          }
                          className="cursor-pointer mt-1 shrink-0 rounded-full border border-bioluminescent/40 bg-bioluminescent/15 px-2.5 py-0.5 font-mono text-[10px] text-bioluminescent hover:bg-bioluminescent/25"
                        >
                          💬 {count}
                        </button>
                      </div>
                    );
                  })}

                  {showCaughtBonus && node.caughtConfessionBonus && (
                    <div className="rounded-2xl border border-champagne-gold/45 bg-champagne-gold/10 p-3.5 font-serif text-sm italic leading-relaxed text-champagne-gold">
                      {node.caughtConfessionBonus.bonusText}
                    </div>
                  )}

                  <GhostBackspaceBubble
                    moment={node.ghostMoment}
                    sharedAudioCtxRef={sharedKeyAudioCtxRef}
                    initialDelayMs={stepIndex === 0 ? 1450 : 350}
                    isMuted={isAudioMuted}
                    isCaught={caughtMomentIds.includes(node.ghostMoment.id)}
                    onCatchConfession={handleCatchConfession}
                    onOpenComments={setActiveCommentThread}
                    customCommentCount={
                      readerMarginComments[node.ghostMoment.id]?.length ?? 0
                    }
                  />

                  <div className="rounded-2xl border border-champagne-gold/30 bg-forest-deep/70 p-4">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-champagne-gold uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      {node.crossroadsPrompt}
                    </p>

                    <div
                      className={`mt-3 grid grid-cols-1 gap-2.5 ${
                        node.choices.length === 2
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-3"
                      }`}
                    >
                      {node.choices.map((choice) => {
                        const isPicked = step.chosenChoice?.id === choice.id;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() =>
                              handleSelectBranchChoice(stepIndex, choice)
                            }
                            className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                              isPicked
                                ? "border-champagne-gold bg-champagne-gold/20 text-lily-ivory shadow-[0_0_20px_rgba(212,175,55,0.18)]"
                                : "border-white/10 bg-obsidian/75 text-moonlight-silver/80 hover:border-bioluminescent/45"
                            }`}
                          >
                            <span className="block font-mono text-[9px] tracking-wider text-bioluminescent uppercase">
                              {choice.badge}
                            </span>
                            <span className="mt-1 block font-sans text-xs leading-snug">
                              {choice.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {step.chosenChoice && (
                    <div className="rounded-2xl border border-bioluminescent/25 bg-emerald-950/35 p-3.5 font-serif text-base italic text-lily-ivory">
                      → {step.chosenChoice.immediateReactionParagraph}
                    </div>
                  )}
                </div>
              );
            })}

            {earnedEnding && (
              <div className="space-y-4 rounded-3xl border-2 border-champagne-gold/60 bg-[#06150E] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-champagne-gold uppercase">
                    ★ {earnedEnding.badge} ({discoveredEndingIds.length}/6 Son
                    Keşfedildi)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveCommentThread({
                        paragraphId: earnedEnding.id,
                        excerptTitle: earnedEnding.title,
                        builtInComments: [earnedEnding.finalFriendComment],
                      })
                    }
                    className="cursor-pointer rounded-full border border-champagne-gold/50 bg-champagne-gold/20 px-3 py-0.5 font-mono text-[10px] text-champagne-gold"
                  >
                    💬 ★ Özel Final Notu
                  </button>
                </div>

                <h3 className="font-serif text-3xl italic text-lily-ivory">
                  {earnedEnding.title}
                </h3>

                <div className="space-y-3 font-serif text-lg leading-relaxed text-moonlight-silver/95">
                  {earnedEnding.epilogueParagraphs.map((para, idx) => (
                    <p key={`epilogue-${idx}`}>{para}</p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={handleRestartStory}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-4 py-2.5 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/25"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Farklı Seçimlerle Diğer Sonları Keşfet
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveView("cover")}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold bg-champagne-gold/25 px-5 py-2.5 font-mono text-xs font-semibold text-champagne-gold hover:bg-champagne-gold/35"
                  >
                    Bu Sona Özel Kitap Kapağını Gör →
                  </button>
                </div>
              </div>
            )}
          </div>

          {activeCommentThread && (
            <aside className="space-y-3 rounded-2xl border border-bioluminescent/30 bg-obsidian/92 p-4 lg:col-span-5 lg:sticky lg:top-0">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-bioluminescent uppercase">
                    <MessageSquareText className="h-3.5 w-3.5" />
                    Satır Arası Yorumlar
                  </span>
                  <h4 className="mt-0.5 font-serif text-lg italic text-lily-ivory">
                    {activeCommentThread.excerptTitle}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCommentThread(null)}
                  className="cursor-pointer font-mono text-xs text-moonlight-silver/60 hover:text-lily-ivory"
                >
                  Kapat ×
                </button>
              </div>

              <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                {activeCommentThread.builtInComments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`rounded-xl border p-3 ${
                      comment.isFriendSecretNote
                        ? "border-champagne-gold/55 bg-champagne-gold/15"
                        : "border-white/10 bg-forest-deep/65"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span
                        className={
                          comment.isFriendSecretNote
                            ? "font-semibold text-champagne-gold"
                            : "text-bioluminescent"
                        }
                      >
                        {comment.username}
                      </span>
                      <span className="text-moonlight-silver/45">
                        ♥ {comment.likes}
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-lily-ivory/90">
                      {comment.text}
                    </p>
                  </div>
                ))}

                {activeCustomComments.map((userComment, idx) => (
                  <div
                    key={`dilara-comment-${idx}`}
                    className="rounded-xl border border-bioluminescent/45 bg-emerald-950/55 p-3"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-semibold text-jade-mist">
                        @dilara (Senin Notun)
                      </span>
                      <span className="text-bioluminescent">Kalıcı Not</span>
                    </div>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-lily-ivory">
                      {userComment}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmitReaderComment}
                className="flex items-center gap-2 border-t border-white/10 pt-2"
              >
                <input
                  type="text"
                  maxLength={140}
                  value={newCommentDraft}
                  onChange={(e) => setNewCommentDraft(e.target.value)}
                  placeholder="Satır arasına kendi yorumunu bırak..."
                  className="flex-1 rounded-xl border border-white/15 bg-forest-deep/85 px-3 py-2 font-sans text-xs text-lily-ivory outline-none focus:border-bioluminescent"
                />
                <button
                  type="submit"
                  aria-label="Yorum ekle"
                  className="cursor-pointer rounded-xl border border-bioluminescent/45 bg-bioluminescent/20 p-2 text-bioluminescent hover:bg-bioluminescent/30"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </aside>
          )}
        </div>
      ) : (
        <div className="mt-5">
          <DynamicWattpadCover
            dominantMood={dominantMood}
            earnedEnding={earnedEnding}
            caughtConfessionsCount={caughtMomentIds.length}
            completedChoicesCount={completedChoicesCount}
            unlockedEndingsCount={discoveredEndingIds.length}
          />
        </div>
      )}
    </div>
  );
}