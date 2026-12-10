export type AuthorMoodTheme =
  | "emerald-chaos"
  | "crimson-tension"
  | "gold-confession";

export type StoryNodeId =
  // Perde 1
  | "act1-root"
  // Perde 2 (3 Ayrı Dal)
  | "act2-umbrella"
  | "act2-terrace"
  | "act2-attic"
  // Perde 3 (3 Ayrı Dal)
  | "act3-nightdrive"
  | "act3-blackout"
  | "act3-sketchbook"
  // Perde 4 (3 Ayrı Dal)
  | "act4-phonecall"
  | "act4-truthgame"
  | "act4-sharedmusic"
  // Perde 5 (3 Ayrı Final Perdesi)
  | "act5-dawn-rooftop"
  | "act5-runaway-highway"
  | "act5-canvas-promise";

export type StoryEndingId =
  | "ending-crimson-umbrella"
  | "ending-chaos-partners"
  | "ending-gold-portrait"
  | "ending-highway-dawn"
  | "ending-caught-neighbors"
  | "ending-unsent-truth";

export interface MarginReaderComment {
  id: string;
  username: string;
  timestamp: string;
  text: string;
  likes: number;
  isFriendSecretNote?: boolean;
}

export interface GhostBackspaceMoment {
  id: string;
  senderName: string;
  timeLabel: string;
  deletedConfession: string;
  actuallySentText: string;
  marginComments: readonly MarginReaderComment[];
}

export interface StoryParagraphBlock {
  id: string;
  text: string;
  comments: readonly MarginReaderComment[];
}

export interface BranchingAuthorChoice {
  id: string;
  badge: string;
  label: string;
  moodTheme: AuthorMoodTheme;
  immediateReactionParagraph: string;
  nextNodeId?: StoryNodeId;
  endingId?: StoryEndingId;
}

export interface BranchingStoryNode {
  id: StoryNodeId;
  actNumber: 1 | 2 | 3 | 4 | 5;
  chapterTitle: string;
  timeStamp: string;
  // Bir önceki perdede hangi düğümden gelindiğine göre hikayeyi birbirine bağlayan özel geçiş paragrafı
  bridgeByPreviousNode?: Partial<Record<StoryNodeId, string>>;
  paragraphs: readonly StoryParagraphBlock[];
  // Eğer oyuncu önceki perdelerde silinen itirafları yakaladıysa açılan ekstra gizli paragraf
  caughtConfessionBonus?: {
    minCaughtRequired: number;
    bonusText: string;
  };
  ghostMoment: GhostBackspaceMoment;
  crossroadsPrompt: string;
  choices: readonly BranchingAuthorChoice[];
}

export interface StoryEndingDefinition {
  id: StoryEndingId;
  endingNumber: number;
  badge: string;
  title: string;
  moodTheme: AuthorMoodTheme;
  epilogueParagraphs: readonly string[];
  coverTitle: string;
  coverSubtitle: string;
  finalFriendComment: MarginReaderComment;
}