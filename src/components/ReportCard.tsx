import type { Report } from "@/lib/report";

function scoreColor(score: number, max: number) {
  const pct = score / max;
  if (pct >= 0.75) return "text-green-400";
  if (pct >= 0.5) return "text-yellow-400";
  return "text-red-400";
}

function barColor(score: number) {
  if (score >= 8) return "bg-green-500";
  if (score >= 5) return "bg-yellow-500";
  return "bg-red-500";
}

export default function ReportCard({
  report,
  locked,
}: {
  report: Report;
  locked: boolean;
}) {
  const visibleFixes = locked ? report.topFixes.slice(0, 1) : report.topFixes;

  return (
    <div className="w-full max-w-2xl space-y-6">
      {/* Overall score */}
      <div className="rounded-xl border border-gray-700 p-6 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-wide">
          Overall score
        </p>
        <p className={`text-6xl font-bold mt-2 ${scoreColor(report.overallScore, 100)}`}>
          {report.overallScore}
          <span className="text-2xl text-gray-500">/100</span>
        </p>
        <p className="mt-2 font-semibold">{report.verdict}</p>
        <p className="mt-3 text-gray-300">{report.summary}</p>
      </div>

      {/* Biggest weakness */}
      <div className="rounded-xl border border-red-800 bg-red-950/40 p-5">
        <p className="text-sm uppercase tracking-wide text-red-300">
          Biggest weakness
        </p>
        <p className="mt-1 text-gray-200">{report.biggestWeakness}</p>
      </div>

      {/* Top fixes */}
      <div className="rounded-xl border border-gray-700 p-6">
        <h2 className="text-lg font-semibold mb-4">Top fixes</h2>
        <div className="space-y-4">
          {visibleFixes.map((fix, i) => (
            <div key={i} className="border-l-2 border-white pl-4">
              <p className="text-xs text-gray-400">{fix.timestamp}</p>
              <p className="font-semibold">{fix.issue}</p>
              <p className="text-gray-300">{fix.suggestion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed breakdown */}
      <div className="relative rounded-xl border border-gray-700 p-6">
        <h2 className="text-lg font-semibold mb-4">Detailed breakdown</h2>
        <div className={locked ? "blur-sm select-none pointer-events-none" : ""}>
          <div className="space-y-5">
            {report.metrics.map((m) => (
              <div key={m.name}>
                <div className="flex justify-between mb-1">
                  <span className="font-medium">{m.name}</span>
                  <span className={scoreColor(m.score, 10)}>{m.score}/10</span>
                </div>
                <div className="h-2 rounded bg-gray-800">
                  <div
                    className={`h-2 rounded ${barColor(m.score)}`}
                    style={{ width: `${m.score * 10}%` }}
                  />
                </div>
                <p className="mt-1 text-sm text-gray-400">{m.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-gray-950/60 text-center p-6">
            <p className="font-semibold text-lg">Unlock the full report</p>
            <p className="text-gray-300 text-sm mt-1">
              See every score, reason and fix for your video.
            </p>
            <button
              disabled
              className="mt-4 rounded-lg bg-white px-5 py-2 font-semibold text-black opacity-70"
            >
              Upgrade (coming soon)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}