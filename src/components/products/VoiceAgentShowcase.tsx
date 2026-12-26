"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Globe,
  Headphones,
  Languages,
  Mic,
  Pause,
  PhoneCall,
  Play,
  Star,
  Tag,
  Wallet,
} from "lucide-react";
import {
  VOICE_FEATURE_PILLS,
  VOICE_FILTERS,
  VOICE_PROFILES,
  VOICE_SHOWCASE_HEADER,
  type VoiceFeaturePill,
  type VoiceFilter,
  type VoiceProfile,
} from "@/data/voices";

type SampleLang = "hi" | "en";

const WAVE_BARS = [
  24, 42, 68, 36, 84, 58, 96, 48, 76, 34, 88, 62, 40, 74, 52, 90, 44, 66, 32,
  78, 50, 38,
];

function FeatureIcon({ icon }: { icon: VoiceFeaturePill["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-mz-purple-bright";
  switch (icon) {
    case "mic":
      return <Mic className={cls} />;
    case "tag":
      return <Tag className={cls} />;
    case "wallet":
      return <Wallet className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "languages":
      return <Languages className={cls} />;
    case "phone":
      return <PhoneCall className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
  }
}

/**
 * Interactive AI Voice Calling live preview showcase rendered below
 * "PRODUCT OVERVIEW" on `/products/ai-voice-agent`.
 *
 * Uses real MP3 audio when `audioHindi` / `audioEnglish` are configured in
 * `src/data/voices.ts`, and falls back gracefully to a smooth animated preview
 * timer so the UI is interactive immediately.
 */
export function VoiceAgentShowcase() {
  const [filter, setFilter] = useState<VoiceFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(
    VOICE_PROFILES[0]?.id ?? "priyanka",
  );
  const [playingLang, setPlayingLang] = useState<SampleLang | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const selectedVoice = useMemo(
    () =>
      VOICE_PROFILES.find((v) => v.id === selectedId) ?? VOICE_PROFILES[0],
    [selectedId],
  );

  const filteredVoices = useMemo(() => {
    if (filter === "recommended") {
      return VOICE_PROFILES.filter((v) => v.recommended);
    }
    if (filter === "female") {
      return VOICE_PROFILES.filter((v) => v.gender === "female");
    }
    if (filter === "male") {
      return VOICE_PROFILES.filter((v) => v.gender === "male");
    }
    return VOICE_PROFILES;
  }, [filter]);

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlayingLang(null);
    setProgress(0);
  }, []);

  useEffect(() => stopPlayback, [stopPlayback]);

  const startPlayback = useCallback(
    (voice: VoiceProfile, lang: SampleLang) => {
      const preferredLang: SampleLang =
        lang === "hi" && !voice.audioHindi && voice.audioEnglish
          ? "en"
          : lang === "en" && !voice.audioEnglish && voice.audioHindi
            ? "hi"
            : lang;

      // Clicking the active playing control pauses it cleanly
      if (selectedId === voice.id && playingLang === preferredLang) {
        stopPlayback();
        return;
      }

      stopPlayback();
      setSelectedId(voice.id);
      setPlayingLang(preferredLang);
      setProgress(0);

      const src =
        preferredLang === "hi" ? voice.audioHindi : voice.audioEnglish;
      if (src && typeof Audio !== "undefined") {
        const audio = new Audio(encodeURI(src));
        audioRef.current = audio;

        audio.addEventListener("timeupdate", () => {
          if (audio.duration > 0) {
            setProgress(
              Math.min(100, (audio.currentTime / audio.duration) * 100),
            );
          }
        });
        audio.addEventListener("ended", stopPlayback);
        audio.addEventListener("error", stopPlayback);
        audio.play().catch(stopPlayback);
        return;
      }

      // Smooth simulated sample preview until real audio files are added
      startTimeRef.current = Date.now();
      timerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const pct = Math.min(
          100,
          (elapsed / VOICE_SHOWCASE_HEADER.previewDurationMs) * 100,
        );
        setProgress(pct);
        if (pct >= 100) {
          stopPlayback();
        }
      }, 60);
    },
    [selectedId, playingLang, stopPlayback],
  );

  const isPlaying = playingLang !== null;
  const hasRealAudio = Boolean(
    selectedVoice?.audioHindi || selectedVoice?.audioEnglish,
  );

  return (
    <section className="mt-20 border-t border-white/12 pt-16 sm:mt-24 sm:pt-20">
      {/* Header */}
      <div className="mx-auto max-w-[780px] text-center">
        <span className="inline-flex items-center rounded-full border border-mz-purple-bright/40 bg-mz-purple/15 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.14em] text-mz-purple-bright uppercase">
          {VOICE_SHOWCASE_HEADER.eyebrow}
        </span>

        <h2 className="mz-display mt-5 text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-white">
          <span className="block">{VOICE_SHOWCASE_HEADER.headingLine1}</span>
        </h2>

        <p className="mt-4 text-[13.5px] leading-relaxed text-mz-muted sm:text-[14.5px]">
          {VOICE_SHOWCASE_HEADER.subtitle}
        </p>
      </div>

      {/* Main 2-column Interactive Preview */}
      <div className="mt-12 grid grid-cols-1 items-start gap-7 lg:mt-14 lg:grid-cols-[340px_1fr] lg:gap-8">
        {/* Left — Live Preview Card */}
        <div className="rounded-2xl border border-mz-purple-bright/25 bg-gradient-to-b from-[#160928] to-[#0c0417] p-6 shadow-[0_24px_70px_-28px_rgba(136,68,216,0.45)] sm:p-7">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-[0.12em] text-mz-purple-bright uppercase">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full bg-mz-purple-bright ${
                  isPlaying ? "animate-ping" : ""
                }`}
              />
              {VOICE_SHOWCASE_HEADER.liveBadge}
            </span>
            <span className="text-white/45">
              {VOICE_SHOWCASE_HEADER.languagesBadge}
            </span>
          </div>

          {/* Voice Avatar */}
          <div className="mt-10 flex flex-col items-center text-center">
            <div className="relative flex h-[96px] w-[96px] items-center justify-center rounded-full p-[3px] shadow-[0_0_46px_rgba(156,92,236,0.45)]">
              <div
                className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${selectedVoice.avatarGradient} font-display text-3xl font-bold text-[#0c051a]`}
              >
                {selectedVoice.initials}
              </div>
            </div>

            <h3 className="font-display mt-5 text-2xl font-bold tracking-[-0.02em] text-white uppercase">
              {selectedVoice.name}
            </h3>

            {selectedVoice.recommended && (
              <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[10.5px] font-bold text-[#1b0b2e]">
                <Star className="h-3 w-3 fill-current" />
                {VOICE_SHOWCASE_HEADER.recommendedBadge}
              </span>
            )}
          </div>

          {/* Animated Waveform */}
          <div
            aria-hidden="true"
            className="mt-9 flex h-[48px] items-center justify-center gap-[4px]"
          >
            {WAVE_BARS.map((height, idx) => (
              <span
                key={idx}
                className={`block w-[3px] rounded-full transition-all duration-300 ${
                  isPlaying ? "mz-eq-bar" : ""
                }`}
                style={{
                  height: isPlaying ? `${height}%` : `${Math.max(18, Math.round(height * 0.48))}%`,
                  animationDelay: `${idx * 0.08}s`,
                  background:
                    idx % 2 === 0
                      ? "linear-gradient(180deg, #b57dff 0%, #8844d8 100%)"
                      : "linear-gradient(180deg, #93c5fd 0%, #818cf8 100%)",
                  opacity: isPlaying ? 1 : 0.65,
                }}
              />
            ))}
          </div>

          {/* Language Preview Controls */}
          <div
            className={`mt-8 grid gap-3 ${
              selectedVoice.audioHindi && selectedVoice.audioEnglish
                ? "grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {selectedVoice.audioHindi && (
              <button
                type="button"
                onClick={() => startPlayback(selectedVoice, "hi")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-[13px] font-semibold transition-all ${
                  playingLang === "hi"
                    ? "border-mz-purple-bright bg-mz-purple/25 text-white shadow-[0_0_18px_rgba(156,92,236,0.35)]"
                    : "border-mz-purple/40 bg-white/[0.03] text-white/90 hover:border-mz-purple-bright hover:bg-mz-purple/15"
                }`}
              >
                {playingLang === "hi" ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
                <span>Hindi</span>
              </button>
            )}

            {selectedVoice.audioEnglish && (
              <button
                type="button"
                onClick={() => startPlayback(selectedVoice, "en")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-[13px] font-semibold transition-all ${
                  playingLang === "en"
                    ? "border-mz-purple-bright bg-mz-purple/25 text-white shadow-[0_0_18px_rgba(156,92,236,0.35)]"
                    : "border-white/15 bg-white/[0.03] text-white/90 hover:border-mz-purple-bright hover:bg-mz-purple/15"
                }`}
              >
                {playingLang === "en" ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
                <span>English</span>
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-gradient-to-r from-mz-purple-bright to-[#e0c3ff] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          {!hasRealAudio && (
            <p className="mt-3 text-center text-[10.5px] text-white/35">
              UI preview mode — drop MP3 samples in{" "}
              <code className="text-white/50">src/data/voices.ts</code>
            </p>
          )}
        </div>

        {/* Right — Filters + Scrollable Voice Grid */}
        <div className="min-w-0">
          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            {VOICE_FILTERS.map((item) => {
              const active = filter === item.id;
              const isRec = item.id === "recommended";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[12px] font-semibold transition-all ${
                    active
                      ? isRec
                        ? "border-amber-400 bg-amber-400/15 text-amber-300"
                        : "border-mz-purple-bright bg-mz-purple text-white"
                      : isRec
                        ? "border-amber-400/45 bg-transparent text-amber-300/90 hover:border-amber-400 hover:bg-amber-400/10"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {isRec && <Star className="h-3 w-3 fill-current" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Grid */}
          <div className="mt-5 max-h-[420px] overflow-y-auto pr-2 [scrollbar-color:rgba(156,92,236,0.45)_transparent] [scrollbar-width:thin]">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredVoices.map((voice) => {
                const isSelected = voice.id === selectedVoice.id;
                const isVoicePlaying = isSelected && isPlaying;

                return (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => startPlayback(voice, "hi")}
                    className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                      isSelected
                        ? "border-amber-400/75 bg-amber-400/[0.06] shadow-[0_0_24px_-8px_rgba(251,191,36,0.4)]"
                        : voice.recommended
                          ? "border-amber-400/35 bg-[#120820] hover:border-amber-400/65 hover:bg-[#1a0b2e]"
                          : "border-white/10 bg-[#10061d] hover:border-mz-purple-bright/50 hover:bg-[#180a2b]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${voice.avatarGradient} text-[11px] font-bold text-[#0c051a]`}
                      >
                        {voice.initials}
                      </span>
                      <div className="min-w-0">
                        <span className="flex items-center gap-1 truncate text-[13px] font-semibold text-white">
                          {voice.recommended && (
                            <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                          )}
                          <span className="truncate">{voice.name}</span>
                        </span>
                        <span className="block truncate text-[10.5px] text-white/45">
                          {voice.languages}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isVoicePlaying
                          ? "border-mz-purple-bright bg-mz-purple text-white"
                          : isSelected
                            ? "border-white/55 text-white"
                            : "border-white/18 text-white/65 group-hover:border-mz-purple-bright group-hover:text-white"
                      }`}
                    >
                      {isVoicePlaying ? (
                        <Pause className="h-2.5 w-2.5 fill-current" />
                      ) : (
                        <Play className="h-2.5 w-2.5 translate-x-[0.5px] fill-current" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Feature Pills */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        {VOICE_FEATURE_PILLS.map((pill) => (
          <div
            key={pill.id}
            className="inline-flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#10061d] px-4 py-3 transition-colors hover:border-mz-purple/45"
          >
            <span className="mt-0.5">
              <FeatureIcon icon={pill.icon} />
            </span>
            <div>
              <p className="text-[12px] leading-tight font-semibold text-white">
                {pill.title}
              </p>
              <p className="mt-0.5 text-[10.5px] leading-snug text-white/45">
                {pill.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
