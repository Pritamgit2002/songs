"use client";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-900 via-slate-800 to-black text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center space-y-6">

        {/* Badge */}
        <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-sm tracking-wide text-slate-300">
          🎵 AI-powered Music Discovery
        </span>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Find the <span className="text-indigo-400">Perfect Song</span><br />
          for Your Reels & Shorts
        </h1>

        {/* Description */}
        <p className="text-slate-300 text-lg leading-relaxed">
          Upload an image or multiple images, and let Song Chat analyze the vibe,
          mood, colors, and emotion to suggest music that fits perfectly.
          Ideal for Instagram Reels, YouTube Shorts, and TikTok videos.
        </p>

        {/* Feature points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 text-left">
          <div className="rounded-xl bg-white/5 p-4">
            <h3 className="font-semibold text-indigo-300">📸 Image-based</h3>
            <p className="text-sm text-slate-400">
              Music suggestions based on visuals, not just keywords.
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-4">
            <h3 className="font-semibold text-indigo-300">⚡ Trend-aware</h3>
            <p className="text-sm text-slate-400">
              Reels & Shorts friendly tracks that match current trends.
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-4">
            <h3 className="font-semibold text-indigo-300">🎯 Mood Perfect</h3>
            <p className="text-sm text-slate-400">
              From cinematic to chill, hype to emotional.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-6">
          <button className="rounded-xl bg-indigo-500 hover:bg-indigo-600 transition px-6 py-3 font-medium shadow-lg">
            Upload Image & Get Song Ideas →
          </button>
        </div>

      </div>
    </div>
  );
}
