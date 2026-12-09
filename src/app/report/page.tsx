"use client";
import { useState } from "react";
import ReportCard from "@/components/ReportCard";
import { sampleReport } from "@/lib/report";

export default function ReportDemo() {
  const [locked, setLocked] = useState(true);

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">VidTestLab Report</h1>
      <button
        onClick={() => setLocked(!locked)}
        className="mb-8 rounded-lg border border-gray-600 px-4 py-2 text-sm hover:border-white"
      >
        Viewing as: {locked ? "Free user" : "Paid user"} (click to switch)
      </button>
      <ReportCard report={sampleReport} locked={locked} />
    </main>
  );
}