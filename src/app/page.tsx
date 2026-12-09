"use client";
import { useState } from "react";

const PLATFORMS = [
  { id: "youtube", name: "YouTube", freeMinutes: 8 },
  { id: "instagram", name: "Instagram", freeMinutes: 3 },
  { id: "tiktok", name: "TikTok", freeMinutes: 2 },
];

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);
  const platform = PLATFORMS.find((p) => p.id === selected);

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-6 py-16">
      <h1 className="text-4xl font-bold mb-2">VidTestLab</h1>
      <p className="text-gray-400 mb-10 text-center max-w-md">
        Test your video before you post it. Pick a platform to start.
      </p>

      <div className="grid gap-4 sm:grid-cols-3 w-full max-w-2xl">
        {PLATFORMS.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            className={`rounded-xl border p-6 text-lg font-semibold transition ${
              selected === p.id
                ? "border-white bg-gray-800"
                : "border-gray-700 hover:border-gray-400"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {platform && (
        <div className="mt-10 w-full max-w-2xl rounded-xl border border-dashed border-gray-600 p-10 text-center">
          <p className="text-xl font-semibold mb-2">
            Upload your {platform.name} video
          </p>
          <p className="text-gray-400">
            Free plan: up to {platform.freeMinutes} minutes
          </p>
        </div>
      )}
    </main>
  );
}