"use client";

import {
  Camera,
  Crown,
  Feather,
  Film,
  Gift,
  Heart,
  Lock,
  Mic,
  Music,
  Puzzle,
  Sparkles,
  Star,
} from "lucide-react";
import type { SealIconName } from "@/types/advent";

interface WaxSealProps {
  variant?: "crimson" | "gold" | "anniversary" | "opened";
  icon?: SealIconName;
  size?: "sm" | "md" | "lg";
  locked?: boolean;
  label?: string;
}

function renderIcon(icon: SealIconName, sizeClass: string, locked: boolean) {
  if (locked) {
    return <Lock className={sizeClass} strokeWidth={1.75} />;
  }
  switch (icon) {
    case "heart":
      return <Heart className={sizeClass} strokeWidth={1.75} />;
    case "star":
      return <Star className={sizeClass} strokeWidth={1.75} />;
    case "quill":
      return <Feather className={sizeClass} strokeWidth={1.75} />;
    case "camera":
      return <Camera className={sizeClass} strokeWidth={1.75} />;
    case "music":
      return <Music className={sizeClass} strokeWidth={1.75} />;
    case "mic":
      return <Mic className={sizeClass} strokeWidth={1.75} />;
    case "film":
      return <Film className={sizeClass} strokeWidth={1.75} />;
    case "puzzle":
      return <Puzzle className={sizeClass} strokeWidth={1.75} />;
    case "gift":
      return <Gift className={sizeClass} strokeWidth={1.75} />;
    case "crown":
      return <Crown className={sizeClass} strokeWidth={1.75} />;
    case "sparkles":
      return <Sparkles className={sizeClass} strokeWidth={1.75} />;
    default:
      return <Heart className={sizeClass} strokeWidth={1.75} />;
  }
}

export function WaxSeal({
  variant = "crimson",
  icon = "heart",
  size = "md",
  locked = false,
  label,
}: WaxSealProps) {
  const dimensions =
    size === "lg"
      ? "h-20 w-20"
      : size === "sm"
      ? "h-10 w-10"
      : "h-12 w-12";

  const iconSizing =
    size === "lg"
      ? "h-7 w-7"
      : size === "sm"
      ? "h-4 w-4"
      : "h-5 w-5";

  const palette = {
    crimson: {
      outer: "#7d1d2f",
      inner: "#5e1322",
      rim: "#b44355",
      ink: "#f7dfb6",
    },
    gold: {
      outer: "#c89b54",
      inner: "#a67c37",
      rim: "#f2d8a7",
      ink: "#241712",
    },
    anniversary: {
      outer: "#8b1e34",
      inner: "#631222",
      rim: "#e8c47e",
      ink: "#fce9c4",
    },
    opened: {
      outer: "#3d544a",
      inner: "#263830",
      rim: "#c9a462",
      ink: "#f2d8a7",
    },
  }[variant];

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full select-none ${dimensions}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
      >
        {/* Organic scalloped wax seal silhouette */}
        <path
          d="M50 4 C57 4, 61 9, 68 8 C75 7, 81 12, 85 18 C89 24, 94 28, 93 36 C92 43, 97 48, 96 55 C95 62, 91 67, 89 74 C87 81, 81 86, 74 89 C67 92, 62 96, 54 96 C47 96, 42 93, 35 93 C28 93, 21 89, 16 83 C11 77, 7 71, 7 63 C7 56, 3 50, 5 42 C7 35, 9 28, 13 22 C17 16, 23 11, 30 9 C37 7, 43 4, 50 4 Z"
          fill={palette.outer}
        />
        {/* Inner stamped wax ring */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill={palette.inner}
          stroke={palette.rim}
          strokeOpacity="0.65"
          strokeWidth="2.4"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke={palette.rim}
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      <span
        className="absolute inset-0 flex items-center justify-center"
        style={{ color: palette.ink }}
      >
        {label ? (
          <span className="font-serif text-lg font-bold tracking-tight">
            {label}
          </span>
        ) : (
          renderIcon(icon, iconSizing, locked)
        )}
      </span>
    </div>
  );
}
