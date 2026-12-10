"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DataConnection, Peer } from "peerjs";
import {
  MULTIPLAYER_WORD_PACKS,
  type ChaosCardCode,
  type WordPackId,
} from "@/data/multiplayerLexicon";

const PEER_ID_PREFIX = "dilara-zambak-guild-";

export type MultiplayerGameMode = "story-chain" | "fake-artist";
export type RoomStage = "lobby" | "playing" | "results";

export interface GuildPlayer {
  peerId: string;
  nickname: string;
  isHost: boolean;
  isVipFounder: boolean;
  score: number;
  colorHex: string;
}

export interface SharedStrokePoint {
  x: number;
  y: number;
}

export interface SharedCanvasStroke {
  id: string;
  authorPeerId: string;
  colorHex: string;
  width: number;
  isVipGlow?: boolean;
  createdAtMs: number;
  points: SharedStrokePoint[];
}

export interface StoryChainEntry {
  stepIndex: number;
  kind: "text" | "drawing";
  authorPeerId: string;
  authorName: string;
  content: string;
}

export interface StoryChainBook {
  ownerPeerId: string;
  ownerName: string;
  entries: StoryChainEntry[];
}

export interface FakeArtistState {
  categoryHint: string;
  secretWord: string;
  fakeArtistPeerId: string;
  turnOrderPeerIds: string[];
  currentTurnIndex: number;
  strokesCompleted: number;
  totalTurns: number;
  phase: "drawing" | "voting" | "revealed";
  votesByVoter: Record<string, string>;
}

export interface GuildRoomState {
  roomCode: string;
  stage: RoomStage;
  selectedMode: MultiplayerGameMode;
  selectedPackIds: WordPackId[];
  players: GuildPlayer[];
  activeChaosCard: ChaosCardCode | null;
  scoreMultiplier: number;
  // Mod 1: Dinamik N-Aşamalı Geri Dönmeyen Kurgu & Çizim Zinciri
  storyChainOrderPeerIds: string[];
  storyRoundStep: number;
  storyTotalSteps: number;
  storyBooks: StoryChainBook[];
  storySubmissionsCount: number;
  // Mod 2: Sahte Ressam
  fakeArtist: FakeArtistState | null;
  sharedStrokes: SharedCanvasStroke[];
}

type P2PWireMessage =
  | { type: "JOIN_REQUEST"; nickname: string; isVipFounder: boolean }
  | { type: "SYNC_ROOM_STATE"; state: GuildRoomState }
  | {
      type: "SUBMIT_STORY_STEP";
      fromPeerId: string;
      step: number;
      bookIndex: number;
      payload: string;
    }
  | { type: "APPEND_SHARED_STROKE"; stroke: SharedCanvasStroke }
  | { type: "SUBMIT_FAKE_VOTE"; voterPeerId: string; suspectPeerId: string }
  | { type: "TRIGGER_CHAOS_CARD"; cardCode: ChaosCardCode | null }
  | { type: "FANTA_CELEBRATION_PING"; senderName: string };

const PLAYER_COLORS = [
  "#34D399",
  "#D4AF37",
  "#38BDF8",
  "#FB7185",
  "#C084FC",
  "#FBBF24",
] as const;

function cryptoRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return (buffer[0] ?? 0) % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function shuffleArrayCrypto<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = cryptoRandomInt(i + 1);
    const swapped = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = swapped;
  }
  return copy;
}

function generateCleanRoomCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i += 1) {
    out += chars[cryptoRandomInt(chars.length)];
  }
  return out;
}

export function usePeerMultiplayer() {
  const peerInstanceRef = useRef<Peer | null>(null);
  const hostConnectionsRef = useRef<Map<string, DataConnection>>(new Map());
  const guestConnectionRef = useRef<DataConnection | null>(null);
  const isHostRef = useRef<boolean>(false);

  // Sahte Ressamın hep aynı kişiye gelmesini önleyen geçmiş izleyici
  const fakeHistoryRef = useRef<{ lastPeerId: string | null; streak: number }>({
    lastPeerId: null,
    streak: 0,
  });

  const [myPeerId, setMyPeerId] = useState<string>("");
  const [connectionStatus, setConnectionStatus] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fantaPingNonce, setFantaPingNonce] = useState<number>(0);

  const [roomState, setRoomState] = useState<GuildRoomState | null>(null);
  const roomStateRef = useRef<GuildRoomState | null>(null);

  const updateAndBroadcastState = useCallback(
    (updater: (prev: GuildRoomState) => GuildRoomState) => {
      const prev = roomStateRef.current;
      if (!prev) return;
      const next = updater(prev);
      roomStateRef.current = next;
      setRoomState(next);

      if (isHostRef.current) {
        const syncMsg: P2PWireMessage = {
          type: "SYNC_ROOM_STATE",
          state: next,
        };
        hostConnectionsRef.current.forEach((conn) => {
          if (conn.open) {
            conn.send(syncMsg);
          }
        });
      }
    },
    []
  );

  const broadcastEventFromHost = useCallback((msg: P2PWireMessage) => {
    hostConnectionsRef.current.forEach((conn) => {
      if (conn.open) {
        conn.send(msg);
      }
    });
  }, []);

  const handleIncomingHostAction = useCallback(
    (senderPeerId: string, message: P2PWireMessage) => {
      if (!isHostRef.current) return;

      if (message.type === "JOIN_REQUEST") {
        updateAndBroadcastState((prev) => {
          const exists = prev.players.some((p) => p.peerId === senderPeerId);
          if (exists) return prev;

          const nextPlayer: GuildPlayer = {
            peerId: senderPeerId,
            nickname: message.nickname.trim().slice(0, 18) || "Misafir",
            isHost: false,
            isVipFounder: message.isVipFounder,
            score: 0,
            colorHex:
              PLAYER_COLORS[prev.players.length % PLAYER_COLORS.length] ??
              "#38BDF8",
          };
          return {
            ...prev,
            players: [...prev.players, nextPlayer],
          };
        });
      } else if (message.type === "SUBMIT_STORY_STEP") {
        updateAndBroadcastState((prev) => {
          if (message.step !== prev.storyRoundStep) return prev;

          const sender = prev.players.find(
            (p) => p.peerId === message.fromPeerId
          );
          const entryKind: "text" | "drawing" =
            message.step % 2 === 0 ? "text" : "drawing";

          const newEntry: StoryChainEntry = {
            stepIndex: message.step,
            kind: entryKind,
            authorPeerId: message.fromPeerId,
            authorName: sender?.nickname ?? "Oyuncu",
            content: message.payload,
          };

          const updatedBooks = prev.storyBooks.map((book, idx) => {
            if (idx !== message.bookIndex) return book;
            const filtered = book.entries.filter(
              (e) => e.stepIndex !== message.step
            );
            return {
              ...book,
              entries: [...filtered, newEntry].sort(
                (a, b) => a.stepIndex - b.stepIndex
              ),
            };
          });

          const completedForCurrentStep = updatedBooks.filter((b) =>
            b.entries.some((e) => e.stepIndex === message.step)
          ).length;

          const expectedCount = prev.storyChainOrderPeerIds.length;

          if (completedForCurrentStep >= expectedCount) {
            if (message.step + 1 < prev.storyTotalSteps) {
              return {
                ...prev,
                storyBooks: updatedBooks,
                storyRoundStep: message.step + 1,
                storySubmissionsCount: 0,
              };
            }
            return {
              ...prev,
              stage: "results",
              storyBooks: updatedBooks,
              storySubmissionsCount: completedForCurrentStep,
            };
          }

          return {
            ...prev,
            storyBooks: updatedBooks,
            storySubmissionsCount: completedForCurrentStep,
          };
        });
      } else if (message.type === "APPEND_SHARED_STROKE") {
        updateAndBroadcastState((prev) => {
          if (!prev.fakeArtist || prev.fakeArtist.phase !== "drawing") {
            return prev;
          }
          const nextStrokesCount = prev.fakeArtist.strokesCompleted + 1;
          const reachedVoting = nextStrokesCount >= prev.fakeArtist.totalTurns;

          return {
            ...prev,
            sharedStrokes: [...prev.sharedStrokes, message.stroke],
            fakeArtist: {
              ...prev.fakeArtist,
              strokesCompleted: nextStrokesCount,
              currentTurnIndex:
                (prev.fakeArtist.currentTurnIndex + 1) %
                prev.fakeArtist.turnOrderPeerIds.length,
              phase: reachedVoting ? "voting" : "drawing",
            },
          };
        });
      } else if (message.type === "SUBMIT_FAKE_VOTE") {
        updateAndBroadcastState((prev) => {
          if (!prev.fakeArtist || prev.fakeArtist.phase !== "voting") {
            return prev;
          }
          const nextVotes = {
            ...prev.fakeArtist.votesByVoter,
            [message.voterPeerId]: message.suspectPeerId,
          };

          const allVoted =
            Object.keys(nextVotes).length >= prev.players.length;

          if (!allVoted) {
            return {
              ...prev,
              fakeArtist: { ...prev.fakeArtist, votesByVoter: nextVotes },
            };
          }

          const tally: Record<string, number> = {};
          Object.values(nextVotes).forEach((suspectId) => {
            tally[suspectId] = (tally[suspectId] ?? 0) + 1;
          });

          const fakeId = prev.fakeArtist.fakeArtistPeerId;
          const fakeCaught =
            (tally[fakeId] ?? 0) > prev.players.length / 2;
          const mult = prev.scoreMultiplier;

          const scoredPlayers = prev.players.map((player) => {
            if (player.peerId === fakeId) {
              return {
                ...player,
                score: player.score + (fakeCaught ? 0 : 20 * mult),
              };
            }
            const votedCorrect = nextVotes[player.peerId] === fakeId;
            return {
              ...player,
              score: player.score + (votedCorrect ? 10 * mult : 0),
            };
          });

          return {
            ...prev,
            players: scoredPlayers,
            fakeArtist: {
              ...prev.fakeArtist,
              votesByVoter: nextVotes,
              phase: "revealed",
            },
          };
        });
      } else if (message.type === "FANTA_CELEBRATION_PING") {
        setFantaPingNonce((n) => n + 1);
        broadcastEventFromHost(message);
      }
    },
    [broadcastEventFromHost, updateAndBroadcastState]
  );

  const createRoomAsHost = useCallback(
    async (nickname: string, isVipFounder: boolean) => {
      setConnectionStatus("connecting");
      setErrorMessage(null);

      try {
        const { default: PeerConstructor } = await import("peerjs");
        const code = generateCleanRoomCode();
        const hostPeerId = `${PEER_ID_PREFIX}${code}`;

        const peer = new PeerConstructor(hostPeerId);
        peerInstanceRef.current = peer;
        isHostRef.current = true;

        peer.on("open", (openedId) => {
          setMyPeerId(openedId);
          const initialState: GuildRoomState = {
            roomCode: code,
            stage: "lobby",
            selectedMode: "story-chain",
            selectedPackIds: isVipFounder
              ? ["classic", "anime-vip", "bl-racing-vip", "wattpad-vip"]
              : ["classic"],
            players: [
              {
                peerId: openedId,
                nickname: nickname.trim().slice(0, 18) || "Dilara",
                isHost: true,
                isVipFounder,
                score: 0,
                colorHex: "#34D399",
              },
            ],
            activeChaosCard: null,
            scoreMultiplier: 1,
            storyChainOrderPeerIds: [openedId],
            storyRoundStep: 0,
            storyTotalSteps: 3,
            storyBooks: [],
            storySubmissionsCount: 0,
            fakeArtist: null,
            sharedStrokes: [],
          };

          roomStateRef.current = initialState;
          setRoomState(initialState);
          setConnectionStatus("connected");
        });

        peer.on("connection", (conn) => {
          hostConnectionsRef.current.set(conn.peer, conn);

          conn.on("open", () => {
            if (roomStateRef.current) {
              conn.send({
                type: "SYNC_ROOM_STATE",
                state: roomStateRef.current,
              } satisfies P2PWireMessage);
            }
          });

          conn.on("data", (rawData) => {
            const parsed = rawData as P2PWireMessage;
            handleIncomingHostAction(conn.peer, parsed);
          });

          conn.on("close", () => {
            hostConnectionsRef.current.delete(conn.peer);
            updateAndBroadcastState((prev) => ({
              ...prev,
              players: prev.players.filter((p) => p.peerId !== conn.peer),
            }));
          });
        });

        peer.on("error", () => {
          setConnectionStatus("error");
          setErrorMessage(
            "P2P sinyal ağına bağlanırken bir sorun oluştu. Tekrar deneyin."
          );
        });
      } catch {
        setConnectionStatus("error");
        setErrorMessage("WebRTC başlatılamadı.");
      }
    },
    [handleIncomingHostAction, updateAndBroadcastState]
  );

  const joinRoomAsGuest = useCallback(
    async (roomCode: string, nickname: string, isVipFounder = false) => {
      const normalizedCode = roomCode.trim().toUpperCase();
      if (!normalizedCode) return;

      setConnectionStatus("connecting");
      setErrorMessage(null);

      try {
        const { default: PeerConstructor } = await import("peerjs");
        const peer = new PeerConstructor();
        peerInstanceRef.current = peer;
        isHostRef.current = false;

        peer.on("open", (guestId) => {
          setMyPeerId(guestId);
          const conn = peer.connect(`${PEER_ID_PREFIX}${normalizedCode}`, {
            reliable: true,
          });
          guestConnectionRef.current = conn;

          conn.on("open", () => {
            setConnectionStatus("connected");
            conn.send({
              type: "JOIN_REQUEST",
              nickname,
              isVipFounder,
            } satisfies P2PWireMessage);
          });

          conn.on("data", (rawData) => {
            const msg = rawData as P2PWireMessage;
            if (msg.type === "SYNC_ROOM_STATE") {
              roomStateRef.current = msg.state;
              setRoomState(msg.state);
            } else if (msg.type === "FANTA_CELEBRATION_PING") {
              setFantaPingNonce((n) => n + 1);
            }
          });

          conn.on("close", () => {
            setConnectionStatus("error");
            setErrorMessage("Oda kurucusu bağlantıyı kapattı.");
          });

          conn.on("error", () => {
            setConnectionStatus("error");
            setErrorMessage("Odaya bağlanılamadı. Oda kodunu kontrol edin.");
          });
        });

        peer.on("error", () => {
          setConnectionStatus("error");
          setErrorMessage(
            "Bu oda kodu bulunamadı veya oda henüz açık değil."
          );
        });
      } catch {
        setConnectionStatus("error");
        setErrorMessage("Bağlantı kurulamadı.");
      }
    },
    []
  );

  const sendAction = useCallback(
    (msg: P2PWireMessage) => {
      if (isHostRef.current) {
        handleIncomingHostAction(myPeerId, msg);
      } else if (guestConnectionRef.current?.open) {
        guestConnectionRef.current.send(msg);
      }
    },
    [handleIncomingHostAction, myPeerId]
  );

  const setLobbyModeAndPacks = useCallback(
    (mode: MultiplayerGameMode, packIds: WordPackId[]) => {
      if (!isHostRef.current) return;
      updateAndBroadcastState((prev) => ({
        ...prev,
        selectedMode: mode,
        selectedPackIds: packIds.length > 0 ? packIds : ["classic"],
      }));
    },
    [updateAndBroadcastState]
  );

  const startSelectedGame = useCallback(() => {
    if (!isHostRef.current) return;

    updateAndBroadcastState((prev) => {
      const allPeerIds = prev.players.map((p) => p.peerId);
      const playerCount = allPeerIds.length;

      // Lobide oyun başlamadan önce yazılmış Kaos Kartı varsa KORUNUR (#3 düzeltmesi)
      const preservedChaos = prev.activeChaosCard;
      const preservedMultiplier = preservedChaos === "FANTA" ? 2 : 1;

      if (prev.selectedMode === "story-chain") {
        // Rastgele dairesel sıra (#4 ve #6): 3+ kişide toplam adım = oyuncu sayısı, asla geri dönmez!
        const shuffledRing = shuffleArrayCrypto(allPeerIds);
        const totalSteps =
          playerCount >= 3 ? playerCount : playerCount === 2 ? 4 : 3;

        const books: StoryChainBook[] = shuffledRing.map((pid) => {
          const owner = prev.players.find((p) => p.peerId === pid);
          return {
            ownerPeerId: pid,
            ownerName: owner?.nickname ?? "Oyuncu",
            entries: [],
          };
        });

        return {
          ...prev,
          stage: "playing",
          activeChaosCard: preservedChaos,
          scoreMultiplier: preservedMultiplier,
          storyChainOrderPeerIds: shuffledRing,
          storyRoundStep: 0,
          storyTotalSteps: totalSteps,
          storyBooks: books,
          storySubmissionsCount: 0,
        };
      }

      // Mod 2: Sahte Ressam — Adil Kriptografik Seçim (#1) + Rastgele Başlangıç (#4) + Kişi×3 Tur (#6)
      const activePacks = MULTIPLAYER_WORD_PACKS.filter((pack) =>
        prev.selectedPackIds.includes(pack.id)
      );
      const chosenPack =
        activePacks[cryptoRandomInt(activePacks.length)] ??
        MULTIPLAYER_WORD_PACKS[0]!;
      const chosenWord =
        chosenPack.words[cryptoRandomInt(chosenPack.words.length)] ??
        "Gece Zambağı";

      const shuffledCandidates = shuffleArrayCrypto(allPeerIds);
      let candidatePool = shuffledCandidates;

      if (playerCount >= 3 && fakeHistoryRef.current.lastPeerId) {
        candidatePool = shuffledCandidates.filter(
          (id) => id !== fakeHistoryRef.current.lastPeerId
        );
      } else if (
        playerCount === 2 &&
        fakeHistoryRef.current.lastPeerId &&
        fakeHistoryRef.current.streak >= 2
      ) {
        candidatePool = shuffledCandidates.filter(
          (id) => id !== fakeHistoryRef.current.lastPeerId
        );
      }

      const fakeId =
        candidatePool[cryptoRandomInt(candidatePool.length)] ??
        shuffledCandidates[0]!;

      if (fakeHistoryRef.current.lastPeerId === fakeId) {
        fakeHistoryRef.current.streak += 1;
      } else {
        fakeHistoryRef.current = { lastPeerId: fakeId, streak: 1 };
      }

      const randomizedTurnOrder = shuffleArrayCrypto(allPeerIds);
      const dynamicTotalTurns = Math.max(4, playerCount * 3);

      return {
        ...prev,
        stage: "playing",
        activeChaosCard: preservedChaos,
        scoreMultiplier: preservedMultiplier,
        sharedStrokes: [],
        fakeArtist: {
          categoryHint: chosenPack.categoryHint,
          secretWord: chosenWord,
          fakeArtistPeerId: fakeId,
          turnOrderPeerIds: randomizedTurnOrder,
          currentTurnIndex: 0,
          strokesCompleted: 0,
          totalTurns: dynamicTotalTurns,
          phase: "drawing",
          votesByVoter: {},
        },
      };
    });
  }, [updateAndBroadcastState]);

  const returnRoomToLobby = useCallback(() => {
    if (!isHostRef.current) return;
    updateAndBroadcastState((prev) => ({
      ...prev,
      stage: "lobby",
      activeChaosCard: null,
      scoreMultiplier: 1,
    }));
  }, [updateAndBroadcastState]);

  const activateHostChaosCard = useCallback(
    (cardCode: ChaosCardCode | null) => {
      if (!isHostRef.current) return;
      if (cardCode === "FANTA") {
        setFantaPingNonce((n) => n + 1);
        broadcastEventFromHost({
          type: "FANTA_CELEBRATION_PING",
          senderName: "VIP Kurucu",
        });
      }

      updateAndBroadcastState((prev) => ({
        ...prev,
        activeChaosCard: cardCode,
        scoreMultiplier: cardCode === "FANTA" ? 2 : 1,
      }));
    },
    [broadcastEventFromHost, updateAndBroadcastState]
  );

  const submitStoryStep = useCallback(
    (step: number, bookIndex: number, payload: string) => {
      sendAction({
        type: "SUBMIT_STORY_STEP",
        fromPeerId: myPeerId,
        step,
        bookIndex,
        payload,
      });
    },
    [myPeerId, sendAction]
  );

  const submitSharedStroke = useCallback(
    (stroke: SharedCanvasStroke) => {
      sendAction({
        type: "APPEND_SHARED_STROKE",
        stroke,
      });
    },
    [sendAction]
  );

  const submitFakeArtistVote = useCallback(
    (suspectPeerId: string) => {
      sendAction({
        type: "SUBMIT_FAKE_VOTE",
        voterPeerId: myPeerId,
        suspectPeerId,
      });
    },
    [myPeerId, sendAction]
  );

  const triggerFantaLobbyCelebration = useCallback(
    (senderName: string) => {
      sendAction({
        type: "FANTA_CELEBRATION_PING",
        senderName,
      });
    },
    [sendAction]
  );

  const disconnectRoom = useCallback(() => {
    hostConnectionsRef.current.forEach((c) => c.close());
    hostConnectionsRef.current.clear();
    guestConnectionRef.current?.close();
    peerInstanceRef.current?.destroy();
    peerInstanceRef.current = null;
    roomStateRef.current = null;
    setRoomState(null);
    setConnectionStatus("idle");
  }, []);

  useEffect(() => {
    return () => {
      disconnectRoom();
    };
  }, [disconnectRoom]);

  return {
    myPeerId,
    isHost: isHostRef.current,
    connectionStatus,
    errorMessage,
    roomState,
    fantaPingNonce,
    createRoomAsHost,
    joinRoomAsGuest,
    disconnectRoom,
    setLobbyModeAndPacks,
    startSelectedGame,
    returnRoomToLobby,
    activateHostChaosCard,
    submitStoryStep,
    submitSharedStroke,
    submitFakeArtistVote,
    triggerFantaLobbyCelebration,
  };
}