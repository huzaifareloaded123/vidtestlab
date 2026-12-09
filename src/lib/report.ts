export type Metric = { name: string; score: number; reason: string };
export type Fix = { timestamp: string; issue: string; suggestion: string };
export type Report = {
  overallScore: number;
  verdict: "Ready to post" | "Needs work" | "Not ready";
  summary: string;
  metrics: Metric[];
  topFixes: Fix[];
  biggestWeakness: string;
};

export const sampleReport: Report = {
  overallScore: 72,
  verdict: "Needs work",
  summary:
    "A clear topic with good visuals, but the opening is slow and the captions are hard to read on mobile.",
  metrics: [
    { name: "Hook", score: 5, reason: "The first 3 seconds are a logo intro, so viewers may scroll away." },
    { name: "Pacing", score: 7, reason: "Good rhythm overall, with a slow section in the middle." },
    { name: "Audio & Voiceover", score: 8, reason: "Voice is clear and background music is balanced." },
    { name: "Captions", score: 6, reason: "Text is small and sits too close to the bottom edge." },
    { name: "Visual Quality", score: 9, reason: "Sharp footage with consistent lighting." },
    { name: "Value / Story", score: 8, reason: "The main point is explained clearly with a good example." },
  ],
  topFixes: [
    { timestamp: "0:00-0:03", issue: "Weak opening", suggestion: "Start with your strongest line or result instead of the logo." },
    { timestamp: "0:18-0:26", issue: "Slow middle section", suggestion: "Cut pauses and repeated points to keep the energy up." },
    { timestamp: "Whole video", issue: "Small captions", suggestion: "Increase caption size and move them higher, away from app buttons." },
  ],
  biggestWeakness: "The first 3 seconds do not give viewers a reason to keep watching.",
};