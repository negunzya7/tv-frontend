"use client";

import React from "react";

const GENRES = ["All", "Action", "Drama", "Romance", "Comedy", "Thriller", "Sci-Fi", "Fantasy", "Horror", "Crime"];

export default function FilterBar({ isDark, titles, activeStatus, setActiveStatus, activeGenre, setActiveGenre }) {
  const totalCount = titles.length;
  const watchingCount = titles.filter((t) => t.status === "Watching").length;
  const planCount = titles.filter((t) => t.status === "Plan to Watch").length;
  const completedCount = titles.filter((t) => t.status === "Completed").length;

  const tabs = [
    { label: "All", count: totalCount },
    { label: "Watching", count: watchingCount },
    { label: "Plan to Watch", count: planCount },
    { label: "Completed", count: completedCount },
  ];

  return (
    <section className="mt-6 space-y-4">
      {/* Primary Status Tabs */}
      <div className={`flex items-center gap-2 border-b overflow-x-auto pb-3 ${isDark ? "border-[#27272A]" : "border-[#E4E4E7]"}`}>
        {tabs.map((tab) => {
          const isActive = activeStatus === tab.label;
          return (
            <button
              key={tab.label}
              onClick={() => setActiveStatus(tab.label)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                isActive
                  ? isDark
                    ? "text-white bg-zinc-800/80 border border-zinc-700"
                    : "text-zinc-900 bg-zinc-200/80 border border-zinc-300"
                  : isDark
                    ? "text-zinc-400 hover:text-zinc-200 border border-transparent"
                    : "text-zinc-500 hover:text-zinc-900 border border-transparent"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`tabular-nums text-xs px-1.5 py-0.5 rounded-md ${
                  isActive ? (isDark ? "bg-zinc-700/60 text-zinc-300" : "bg-zinc-300 text-zinc-800") : isDark ? "bg-zinc-800 text-zinc-400" : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Genre Filter Pill Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        {GENRES.map((genre) => {
          const isActive = activeGenre === genre;
          return (
            <button
              key={genre}
              type="button"
              onClick={() => setActiveGenre(genre)}
              className={`px-3 py-1 rounded-full text-xs transition-all duration-200 border whitespace-nowrap cursor-pointer ${
                isActive
                  ? isDark
                    ? "bg-zinc-800 text-white font-medium border-zinc-600"
                    : "bg-zinc-800 text-white font-medium border-zinc-800"
                  : isDark
                    ? "text-zinc-400 hover:text-zinc-200 border-transparent hover:border-zinc-800"
                    : "text-zinc-500 hover:text-zinc-900 border-transparent hover:border-zinc-300"
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>

      {/* Summary metric text */}
      <div className="flex items-center justify-between text-xs text-[#71717A] pt-1 pb-2">
        <div className="font-normal tabular-nums tracking-wide">
          {totalCount} titles · {watchingCount} watching · {completedCount} completed · {planCount} planned
        </div>
      </div>
    </section>
  );
}
