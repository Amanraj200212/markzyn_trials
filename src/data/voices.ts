export type VoiceGender = "female" | "male";

export type VoiceFilter = "all" | "recommended" | "female" | "male";

export interface VoiceProfile {
  id: string;
  name: string;
  initials: string;
  gender: VoiceGender;
  languages: string;
  recommended?: boolean;
  /** Subtle avatar gradient tailwind classes */
  avatarGradient: string;
  /** Audio file paths under `public/audio/voices/` */
  audioHindi?: string;
  audioEnglish?: string;
}

export interface VoiceFeaturePill {
  id: string;
  icon: "mic" | "tag" | "wallet" | "globe" | "languages" | "phone" | "headphones";
  title: string;
  subtitle: string;
}

/**
 * Single source of truth for the AI Voice Agent live preview showcase
 * rendered below "PRODUCT OVERVIEW" on `/products/ai-voice-agent`.
 *
 * Audio files live in `public/audio/voices/` and are matched 1-to-1 below.
 */
export const VOICE_SHOWCASE_HEADER = {
  eyebrow: "VOICE AI CALLING",
  headingLine1: "Aap Business Sambhalo — HUM Technology",
  subtitle:
    "23 hyper-real voices · 20+ languages with auto-switch · calls, IVR, campaigns ke liye.",
  liveBadge: "LIVE PREVIEW",
  languagesBadge: "20+ Languages · Auto-Switch",
  recommendedBadge: "Recommended voice",
  previewDurationMs: 6000,
} as const;

export const VOICE_FILTERS: { id: VoiceFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "recommended", label: "Recommended" },
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
];

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: "priyanka",
    name: "Priyanka",
    initials: "P",
    gender: "female",
    languages: "Hindi · English",
    recommended: true,
    avatarGradient: "from-[#7dd3fc] via-[#a78bfa] to-[#9C5CEC]",
    audioHindi: "/audio/voices/01 Priyanka - Hindi.wav",
    audioEnglish: "/audio/voices/02 Priyanka - English.wav",
  },
  {
    id: "amrita",
    name: "Amrita",
    initials: "A",
    gender: "female",
    languages: "Hindi · English",
    recommended: true,
    avatarGradient: "from-[#67e8f9] via-[#818cf8] to-[#8844D8]",
    audioHindi: "/audio/voices/03 Amrita - Hindi.wav",
    audioEnglish: "/audio/voices/04 Amrita - English.wav",
  },
  {
    id: "fatima",
    name: "Fatima",
    initials: "F",
    gender: "female",
    languages: "Hindi · English",
    recommended: true,
    avatarGradient: "from-[#93c5fd] via-[#a5b4fc] to-[#8844D8]",
    audioHindi: "/audio/voices/05 Fatima - Hindi.wav",
    audioEnglish: "/audio/voices/06 Fatima - English.wav",
  },
  {
    id: "alisha",
    name: "Alisha",
    initials: "A",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#93c5fd] to-[#818cf8]",
    audioHindi: "/audio/voices/07 Alisha - Hindi.wav",
    audioEnglish: "/audio/voices/08 Alisha - English.wav",
  },
  {
    id: "ankita",
    name: "Ankita",
    initials: "A",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#c4b5fd] to-[#8b5cf6]",
    audioHindi: "/audio/voices/09 Ankita - Hindi.wav",
    audioEnglish: "/audio/voices/10 Ankita - English.wav",
  },
  {
    id: "askar",
    name: "Askar",
    initials: "A",
    gender: "male",
    languages: "Hindi · English",
    avatarGradient: "from-[#6ee7b7] to-[#2dd4bf]",
    audioHindi: "/audio/voices/11 Askar - Hindi.wav",
    audioEnglish: "/audio/voices/12 Askar - English.wav",
  },
  {
    id: "kashish",
    name: "Kashish",
    initials: "K",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#a5b4fc] to-[#7c3aed]",
    audioHindi: "/audio/voices/13 Kashish - Hindi.wav",
    audioEnglish: "/audio/voices/14 Kashish - English.wav",
  },
  {
    id: "krisha",
    name: "Krisha",
    initials: "K",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#7dd3fc] to-[#818cf8]",
    audioHindi: "/audio/voices/15 Krisha - Hindi.wav",
    audioEnglish: "/audio/voices/16 Krisha - English.wav",
  },
  {
    id: "lalita",
    name: "Lalita",
    initials: "L",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#bae6fd] to-[#93c5fd]",
    audioHindi: "/audio/voices/17 Lalita - Hindi.wav",
    audioEnglish: "/audio/voices/18 Lalita - English.wav",
  },
  {
    id: "rohit",
    name: "Rohit",
    initials: "R",
    gender: "male",
    languages: "Hindi · English",
    avatarGradient: "from-[#5eead4] to-[#2dd4bf]",
    audioHindi: "/audio/voices/19 Rohit - Hindi.wav",
    audioEnglish: "/audio/voices/20 Rohit - English.wav",
  },
  {
    id: "taiyo",
    name: "Taiyo",
    initials: "T",
    gender: "male",
    languages: "Hindi · English",
    avatarGradient: "from-[#6ee7b7] to-[#34d399]",
    audioHindi: "/audio/voices/21 Taiyo - Hindi.wav",
    audioEnglish: "/audio/voices/22 Taiyo - English.wav",
  },
  {
    id: "vinay",
    name: "Vinay",
    initials: "V",
    gender: "male",
    languages: "Hindi · English",
    avatarGradient: "from-[#5eead4] to-[#14b8a6]",
    audioHindi: "/audio/voices/23 Vinay - Hindi.wav",
    audioEnglish: "/audio/voices/24 Vinay - English.wav",
  },
  {
    id: "ayushi",
    name: "Ayushi",
    initials: "A",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#a5b4fc] to-[#6366f1]",
    audioHindi: "/audio/voices/25 Ayushi - Hindi.wav",
    audioEnglish: "/audio/voices/26 Ayushi - English.wav",
  },
  {
    id: "mrigu",
    name: "Mrigu",
    initials: "M",
    gender: "male",
    languages: "Hindi · English",
    avatarGradient: "from-[#93c5fd] to-[#38bdf8]",
    audioHindi: "/audio/voices/27 Mrigu - Hindi.wav",
    audioEnglish: "/audio/voices/28 Mrigu - English.wav",
  },
  {
    id: "ruchi",
    name: "Ruchi",
    initials: "R",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#c4b5fd] to-[#9C5CEC]",
    audioHindi: "/audio/voices/29 Ruchi - Hindi.wav",
    audioEnglish: "/audio/voices/30 Ruchi - English.wav",
  },
  {
    id: "shagun",
    name: "Shagun",
    initials: "S",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#d8b4fe] to-[#8844D8]",
    audioHindi: "/audio/voices/31 Shagun - Hindi.wav",
    audioEnglish: "/audio/voices/32 Shagun - English.wav",
  },
  {
    id: "arushi-mature",
    name: "Arushi Mature",
    initials: "AM",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#a5b4fc] to-[#9C5CEC]",
    audioHindi: "/audio/voices/33 Arushi Mature - Hindi.wav",
    audioEnglish: "/audio/voices/34 Arushi Mature - English.wav",
  },
  {
    id: "maya",
    name: "Maya",
    initials: "M",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#c4b5fd] to-[#7c3aed]",
    audioHindi: "/audio/voices/35 Maya - Hindi.wav",
    audioEnglish: "/audio/voices/36 Maya - English.wav",
  },
  {
    id: "ritika",
    name: "Ritika",
    initials: "R",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#93c5fd] to-[#8b5cf6]",
    audioHindi: "/audio/voices/37 Ritika - Hindi.wav",
    audioEnglish: "/audio/voices/38 Ritika - English.wav",
  },
  {
    id: "shreya-clear",
    name: "Shreya Clear",
    initials: "SC",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#7dd3fc] to-[#9C5CEC]",
    audioHindi: "/audio/voices/39 Shreya Clear - Hindi.wav",
    audioEnglish: "/audio/voices/40 Shreya Clear - English.wav",
  },
  {
    id: "shreya-smart",
    name: "Shreya Smart",
    initials: "SS",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#a5b4fc] to-[#8844D8]",
    audioHindi: "/audio/voices/41 Shreya Smart - Hindi.wav",
    audioEnglish: "/audio/voices/42 Shreya Smart - English.wav",
  },
  {
    id: "neha",
    name: "Neha",
    initials: "N",
    gender: "female",
    languages: "Hindi",
    avatarGradient: "from-[#d8b4fe] to-[#9C5CEC]",
    audioHindi: "/audio/voices/43 Neha - Hindi.wav",
  },
  {
    id: "nikita",
    name: "Nikita",
    initials: "N",
    gender: "female",
    languages: "Hindi · English",
    avatarGradient: "from-[#c4b5fd] to-[#8844D8]",
    audioHindi: "/audio/voices/44 Nikita - Hindi.wav",
    audioEnglish: "/audio/voices/45 Nikita - English.wav",
  },
];

export const VOICE_FEATURE_PILLS: VoiceFeaturePill[] = [
  {
    id: "cloning",
    icon: "mic",
    title: "Voice Cloning",
    subtitle: "Clone any voice in minutes",
  },
  {
    id: "white-label",
    icon: "tag",
    title: "White-Label",
    subtitle: "Resell under your own brand",
  },
  {
    id: "pay-per-use",
    icon: "wallet",
    title: "Pay-Per-Use",
    subtitle: "No minimums, no lock-in",
  },
  {
    id: "languages",
    icon: "globe",
    title: "20+ Languages",
    subtitle: "Hindi, English & 18 more",
  },
  {
    id: "auto-switch",
    icon: "languages",
    title: "Auto-Switch Mid-Call",
    subtitle: "Detects & matches the caller's language instantly",
  },
  {
    id: "concurrent",
    icon: "phone",
    title: "10,000+ Concurrent Calls",
    subtitle: "Scales with you",
  },
  {
    id: "call-center",
    icon: "headphones",
    title: "Call-Center Ready",
    subtitle: "Launch in 24 hours",
  },
];
