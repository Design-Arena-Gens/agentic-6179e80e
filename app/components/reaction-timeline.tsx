"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

export type ReactionBeat = {
  label: string;
  mood: "awed" | "surprised" | "delighted" | "shocked" | "thoughtful" | "determined";
  highlight: string;
  insight: string;
  timestamp: string;
};

const moodMap: Record<ReactionBeat["mood"], { color: string; emoji: string }> = {
  awed: { color: "bg-amber-100 text-amber-800", emoji: "🤩" },
  surprised: { color: "bg-sky-100 text-sky-700", emoji: "😲" },
  delighted: { color: "bg-emerald-100 text-emerald-700", emoji: "😊" },
  shocked: { color: "bg-rose-100 text-rose-700", emoji: "😱" },
  thoughtful: { color: "bg-indigo-100 text-indigo-700", emoji: "🤔" },
  determined: { color: "bg-purple-100 text-purple-700", emoji: "💪" }
};

export function ReactionTimeline({ beats }: { beats: ReactionBeat[] }) {
  return (
    <div className="space-y-4">
      {beats.map((beat, index) => {
        const mood = moodMap[beat.mood];
        return (
          <motion.article
            key={beat.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, type: "spring", stiffness: 120, damping: 15 }}
            className="rounded-3xl border border-rose-100 bg-white/80 p-6 shadow-sm ring-1 ring-rose-200/40 backdrop-blur"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-rose-900">
                {mood.emoji} {beat.label}
              </h3>
              <span
                className={clsx(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
                  mood.color
                )}
              >
                {beat.timestamp}
              </span>
            </div>
            <p className="mt-3 text-base font-medium text-slate-800">{beat.highlight}</p>
            <p className="mt-2 text-sm text-slate-600">{beat.insight}</p>
          </motion.article>
        );
      })}
    </div>
  );
}
