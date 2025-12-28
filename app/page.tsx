"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoodMeter } from "./components/mood-meter";
import { ReactionTimeline, type ReactionBeat } from "./components/reaction-timeline";

function extractVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      return parsed.searchParams.get("v");
    }
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.replace("/", "");
    }
    return null;
  } catch (error) {
    if (url.length === 11) {
      return url;
    }
    return null;
  }
}

const moodDescriptors: Record<string, { tone: string; energyBoost: number }> = {
  chill: { tone: "soft warmth", energyBoost: -10 },
  hype: { tone: "explosive excitement", energyBoost: 15 },
  analytical: { tone: "keen curiosity", energyBoost: -5 },
  dramatic: { tone: "bold theatrics", energyBoost: 20 }
};

function generateReaction(
  videoId: string,
  mood: keyof typeof moodDescriptors,
  intensity: number
): { headline: string; beats: ReactionBeat[]; emoji: string } {
  const descriptor = moodDescriptors[mood];
  const energyLevel = Math.min(100, Math.max(0, intensity + descriptor.energyBoost));

  const emoji = energyLevel > 75 ? "🔥" : energyLevel > 50 ? "✨" : energyLevel > 25 ? "🌸" : "💭";

  const vibePool: Record<keyof typeof moodDescriptors, [string, string, string]> = {
    chill: [
      "She leans back, eyes sparkling softly as the video opens.",
      "She hums along, soaking in every detail.",
      "She signs off with a gentle smile and a heartfelt nod."
    ],
    hype: [
      "She practically leaps out of her seat the moment it starts!",
      "She can't stop cheering—every beat gets a shoutout.",
      "She ends breathless, grinning and demanding an encore."
    ],
    analytical: [
      "She narrows her eyes, dissecting the intro like a pro.",
      "She pauses to point out the clever storytelling moments.",
      "She wraps it up with a thoughtful takeaway worth rewatching."
    ],
    dramatic: [
      "She gasps loudly before the first line lands.",
      "She clutches her chest, living inside every twist.",
      "She delivers a closing monologue worthy of a cliffhanger."
    ]
  };

  const vibeText = vibePool[mood];

  const beats: ReactionBeat[] = [
    {
      label: "Opening Hook",
      mood: energyLevel > 60 ? "awed" : "thoughtful",
      highlight: vibeText[0],
      insight: `Energy level at ${energyLevel}%, setting the stage with ${descriptor.tone}.`,
      timestamp: "0:15"
    },
    {
      label: "Mid-Video Shift",
      mood: energyLevel > 80 ? "shocked" : energyLevel > 50 ? "surprised" : "delighted",
      highlight: vibeText[1],
      insight: "She notices the small details other viewers might miss and reacts in real time.",
      timestamp: "3:45"
    },
    {
      label: "Final Thoughts",
      mood: energyLevel > 70 ? "determined" : "thoughtful",
      highlight: vibeText[2],
      insight: `She gives the video a ${Math.round(energyLevel / 10)}/10 on the sparkle scale and queues it up for friends.`,
      timestamp: "7:20"
    }
  ];

  return {
    headline: `${emoji} Her ${descriptor.tone} fills the room`,
    beats,
    emoji
  };
}

export default function Page() {
  const [videoUrl, setVideoUrl] = useState("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  const [mood, setMood] = useState<keyof typeof moodDescriptors>("dramatic");
  const [intensity, setIntensity] = useState<number>(72);

  const videoId = useMemo(() => extractVideoId(videoUrl) ?? "dQw4w9WgXcQ", [videoUrl]);
  const reaction = useMemo(() => generateReaction(videoId, mood, intensity), [videoId, mood, intensity]);

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 py-12 sm:px-8">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
        className="rounded-4xl bg-white/90 p-8 shadow-xl ring-1 ring-rose-200/50 backdrop-blur lg:p-12"
      >
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-4 py-1 text-sm font-medium text-blush-700">
              <span className="text-xl">🎬</span>
              Girl Reacts in Real Time
            </span>
            <h1 className="text-4xl font-black text-rose-950 sm:text-5xl">Plug any YouTube link & watch her vibes unfold.</h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              Drop your favorite video, pick her mood, and explore an expressive reaction timeline crafted for streaming fans and storytellers.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 160, damping: 16 }}
            className="relative flex flex-1 items-center justify-center"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-rose-200 shadow-lg">
              <iframe
                title="YouTube player"
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>

        <motion.form
          onSubmit={(event) => event.preventDefault()}
          className="mt-10 space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-semibold uppercase tracking-wide text-slate-500">
            Paste YouTube URL
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="url"
              required
              value={videoUrl}
              onChange={(event) => setVideoUrl(event.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 rounded-2xl border border-rose-200 bg-white/60 px-4 py-3 text-base shadow-sm focus:border-blush-400 focus:outline-none focus:ring-2 focus:ring-blush-300"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-blush-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blush-200 transition hover:bg-blush-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
            >
              Refresh Reaction
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Mood Presets</p>
            <MoodMeter selectedMood={mood} onSelect={setMood} />
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-semibold uppercase tracking-wide text-slate-500">
              Intensity Dial
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blush-600">
                {intensity}% dramatic energy
              </span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={intensity}
              onChange={(event) => setIntensity(Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-rose-200 accent-blush-500"
            />
          </div>
        </motion.form>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 130, damping: 18 }}
        className="rounded-4xl border border-rose-100 bg-white/80 p-8 shadow-lg ring-1 ring-rose-200/40 backdrop-blur lg:p-10"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-rose-400">Reaction Narrative</p>
            <h2 className="text-3xl font-bold text-rose-900">{reaction.headline}</h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1 text-sm font-medium text-rose-600">
            {reaction.emoji} Powered by vibe science
          </span>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
          This timeline imagines how she feels beat-by-beat as the video plays. Adjust mood and intensity to remix the storytelling energy and tailor it for highlight reels, reaction thumbnails, or social media captions.
        </p>

        <div className="mt-8">
          <ReactionTimeline beats={reaction.beats} />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, type: "spring", stiffness: 130, damping: 20 }}
        className="mb-10 rounded-4xl border border-rose-100 bg-gradient-to-r from-white via-rose-50 to-white p-8 shadow-lg ring-1 ring-rose-200/30"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-rose-900">Need a caption?</h3>
            <p className="text-sm text-slate-600">
              Copy this ready-to-post blurb for shorts, TikTok, or thumbnails.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(
                `Her ${moodDescriptors[mood].tone} hits ${intensity}% watching https://youtu.be/${videoId}! ${reaction.headline}`
              );
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <span>📋 Copy caption</span>
          </button>
        </div>
        <p className="mt-3 rounded-2xl bg-white/60 px-4 py-3 text-sm text-slate-700">
          “{reaction.headline} while watching https://youtu.be/{videoId}. #reaction #vibes”
        </p>
      </motion.section>
    </main>
  );
}
