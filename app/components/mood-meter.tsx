"use client";

type MoodPreset = {
  id: string;
  label: string;
  description: string;
  emoji: string;
};

const presets: MoodPreset[] = [
  { id: "chill", label: "Soft Chill", description: "Calm vibes and warm smiles", emoji: "🧋" },
  { id: "hype", label: "Hype Squad", description: "Explosive energy and squeals", emoji: "🎉" },
  { id: "analytical", label: "Deep Dive", description: "Keen observations & thoughtful notes", emoji: "🧠" },
  { id: "dramatic", label: "Drama Queen", description: "Big gasps and heartfelt feels", emoji: "🎭" }
];

export function MoodMeter({
  selectedMood,
  onSelect
}: {
  selectedMood: string;
  onSelect: (id: MoodPreset["id"]) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {presets.map((preset) => (
        <button
          key={preset.id}
          type="button"
          onClick={() => onSelect(preset.id)}
          className={`group rounded-2xl border border-rose-100 bg-white/70 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-rose-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
            selectedMood === preset.id ? "ring-2 ring-rose-400" : ""
          }`}
        >
          <div className="text-2xl">{preset.emoji}</div>
          <p className="mt-2 text-sm font-semibold text-slate-800">{preset.label}</p>
          <p className="mt-1 text-xs text-slate-600">{preset.description}</p>
        </button>
      ))}
    </div>
  );
}
