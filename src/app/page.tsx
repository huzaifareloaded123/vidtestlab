"use client";
import { useState } from "react";

const PLATFORMS = [
  { id: "youtube", name: "YouTube", freeMinutes: 8 },
  { id: "instagram", name: "Instagram", freeMinutes: 3 },
  { id: "tiktok", name: "TikTok", freeMinutes: 2 },
];

function formatTime(secs: number) {
  const m = Math.floor(secs / 60);
  const s = Math.round(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [tooLong, setTooLong] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const platform = PLATFORMS.find((p) => p.id === selected);

  function resetUpload() {
    setFile(null);
    setDuration(null);
    setTooLong(false);
    setError(null);
  }

  function selectPlatform(id: string) {
    setSelected(id);
    resetUpload();
  }

  function processFile(f: File) {
    if (!platform) return;
    resetUpload();

    if (!f.type.startsWith("video/")) {
      setError("Please choose a video file.");
      return;
    }

    const url = URL.createObjectURL(f);
    const video = document.createElement("video");
    video.preload = "metadata";

    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      const secs = video.duration;
      setDuration(secs);
      if (secs > platform.freeMinutes * 60) {
        setTooLong(true);
      } else {
        setFile(f);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not read this video. Try an MP4 file.");
    };

    video.src = url;
  }

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) processFile(f);
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) processFile(f);
  }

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
            onClick={() => selectPlatform(p.id)}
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
        <div className="mt-10 w-full max-w-2xl">
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`block cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition ${
              dragging
                ? "border-white bg-gray-800"
                : "border-gray-600 hover:border-gray-400"
            }`}
          >
            <p className="text-xl font-semibold mb-2">
              Drag and drop your {platform.name} video here
            </p>
            <p className="text-gray-400 mb-4">or click to choose a file</p>
            <p className="text-gray-500 text-sm">
              Free plan: up to {platform.freeMinutes} minutes
            </p>
            <input
              type="file"
              accept="video/*"
              onChange={handleInput}
              className="hidden"
            />
          </label>

          {error && <p className="mt-6 text-center text-red-400">{error}</p>}

          {tooLong && duration !== null && (
            <div className="mt-6 rounded-lg border border-yellow-600 bg-yellow-950 p-4">
              <p className="font-semibold text-yellow-300">
                Your video is {formatTime(duration)} long.
              </p>
              <p className="text-gray-300 mt-1">
                The free plan allows up to {platform.freeMinutes} minutes on{" "}
                {platform.name}. Upgrade to analyze videos up to 15 minutes.
              </p>
              <button
                disabled
                className="mt-4 rounded-lg bg-yellow-500 px-5 py-2 font-semibold text-black opacity-60"
              >
                Upgrade (coming soon)
              </button>
            </div>
          )}

          {file && duration !== null && (
            <div className="mt-6 rounded-lg border border-green-700 bg-green-950 p-4">
              <p className="font-semibold text-green-300">Video accepted</p>
              <p className="text-gray-300 mt-1">
                {file.name} ({formatTime(duration)})
              </p>
              <button
                disabled
                className="mt-4 rounded-lg bg-green-500 px-5 py-2 font-semibold text-black opacity-60"
              >
                Analyze (coming next)
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}