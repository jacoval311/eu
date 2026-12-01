export type DayTheme =
  | "letter"
  | "polaroid"
  | "song"
  | "audio"
  | "video"
  | "puzzle"
  | "voucher"
  | "anniversary"
  | "finale";

export type LanguageCode = "es" | "pt" | "fr";

export type SealIconName =
  | "heart"
  | "star"
  | "quill"
  | "camera"
  | "music"
  | "mic"
  | "film"
  | "puzzle"
  | "gift"
  | "crown"
  | "sparkles";

export interface LetterContent {
  language: LanguageCode;
  languageLabel: string;
  salutation: string;
  paragraphs: string[];
  translationSalutation?: string;
  translationParagraphs?: string[];
  highlightedPhrase?: {
    original: string;
    meaning: string;
  };
  signature: string;
  postscript?: string;
  translationSignature?: string;
  translationPostscript?: string;
}

export interface PolaroidPhoto {
  imageSrc?: string;
  caption: string;
  dateLabel: string;
  location?: string;
  fallbackMood?: "stars" | "candle" | "moon" | "snow" | "heart";
}

export interface PolaroidContent {
  heading?: string;
  photos: PolaroidPhoto[];
  story: string;
}

export interface SongContent {
  title: string;
  artist: string;
  provider: "spotify" | "youtube";
  url: string;
  dedication: string;
}

export interface MediaContent {
  kind: "audio" | "video";
  src?: string;
  title: string;
  subtitle: string;
  durationHint?: string;
  transcriptOrNote?: string;
}

export interface PuzzleContent {
  salutation: string;
  instructions: string[];
  signature: string;
  puzzleImageSrc?: string;
  rewardImageSrc?: string;
  completionMessage: string;
}

export interface VoucherContent {
  instruction: string;
  prizes: string[];
  footerNote: string;
}

export interface AdventDay {
  day: number;
  dateLabel: string;
  title: string;
  teaser: string;
  theme: DayTheme;
  sealIcon: SealIconName;
  specialBadge?: string;
  letter?: LetterContent;
  polaroid?: PolaroidContent;
  song?: SongContent;
  media?: MediaContent;
  puzzle?: PuzzleContent;
  voucher?: VoucherContent;
}
