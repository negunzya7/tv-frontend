"use client";

import React from "react";

export default function TitleList({ isDark, titles, onStepEpisode, onToggleMovieWatched, onUpdateStatus, onDeleteTitle, onOpenManualEdit }) {
  if (titles.length === 0) {
    return (
      <main className="mt-4">
        <div className="py-16 text-center">
          <p className={`text-sm font-medium ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>No titles match your filter criteria.</p>
          <p className="text-xs text-zinc-500 mt-1">Try switching tabs or resetting the genre filter.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mt-4">
      <div className={`divide-y border-t border-b ${isDark ? "divide-[#27272A] border-[#27272A]" : "divide-[#E4E4E7] border-[#E4E4E7]"}`}>
        {titles.map((item) => {
          const isMovie = item.type === "movie";
          const currentEp = item.currentEp || 0;
          const totalEp = item.totalEp || 1;
          const progressPct = isMovie ? (item.watched ? 100 : 0) : Math.min(100, Math.round((currentEp / totalEp) * 100));

          let statusBadgeClass = isDark ? "text-zinc-400 border-zinc-800 bg-[#121215]" : "text-zinc-600 border-zinc-300 bg-zinc-100";

          if (item.status === "Watching") {
            statusBadgeClass = "text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10";
          } else if (item.status === "Completed") {
            statusBadgeClass = isDark ? "text-emerald-400 border-emerald-900/40 bg-emerald-950/20" : "text-emerald-700 border-emerald-300 bg-emerald-50";
          }

          return (
            <div
              key={item.id}
              className={`group py-4 px-1 sm:px-3 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${
                isDark ? "hover:bg-zinc-900/30" : "hover:bg-zinc-100/70"
              }`}
            >
              {/* Left Info: Title + Meta */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <h4 className={`text-base sm:text-lg font-medium truncate tracking-tight ${isDark ? "text-white" : "text-[#18181B]"}`}>{item.title}</h4>
                  {isMovie && <span className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">Movie</span>}
                </div>
                <div className="text-xs text-zinc-500 flex items-center gap-1.5 mt-0.5 tabular-nums">
                  <span>{item.genre}</span>
                  <span>•</span>
                  <span>{item.year}</span>
                  <span>•</span>
                  <span>{item.views}</span>
                </div>
              </div>

              {/* Middle / Right Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 flex-wrap sm:flex-nowrap">
                {/* Episode Tracker or Movie Checkbox */}
                <div className="flex items-center gap-2">
                  {isMovie ? (
                    <label
                      className={`flex items-center gap-2 text-xs cursor-pointer select-none px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
                        isDark ? "text-zinc-300 bg-zinc-900/60 hover:bg-zinc-800/80 border-[#27272A]" : "text-zinc-700 bg-white hover:bg-zinc-50 border-[#E4E4E7]"
                      }`}
                    >
                      <input type="checkbox" checked={!!item.watched} onChange={(e) => onToggleMovieWatched(item.id, e.target.checked)} className="w-4 h-4 rounded accent-[#8B5CF6] cursor-pointer" />
                      <span className={item.watched ? "text-zinc-400 line-through" : isDark ? "text-zinc-200" : "text-zinc-800"}>{item.watched ? "Watched" : "Mark Watched"}</span>
                    </label>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="w-24 sm:w-28 flex flex-col gap-1">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <button
                            onClick={() => onOpenManualEdit(item)}
                            className={`hover:text-[#8B5CF6] underline decoration-dotted underline-offset-2 font-medium transition-colors cursor-pointer ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
                            title="Click to edit episode number"
                          >
                            Ep {currentEp} / {totalEp}
                          </button>
                          <span className="text-[10px] text-zinc-500">{progressPct}%</span>
                        </div>
                        <div className={`w-full h-1 rounded-full overflow-hidden ${isDark ? "bg-zinc-800" : "bg-zinc-200"}`}>
                          <div className="h-full bg-[#8B5CF6] rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }}></div>
                        </div>
                      </div>

                      {/* Step Steppers */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStepEpisode(item.id, -1)}
                          disabled={currentEp <= 0}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold border disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 cursor-pointer ${
                            isDark
                              ? "border-[#27272A] bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-zinc-600"
                              : "border-[#E4E4E7] bg-white text-zinc-700 hover:text-black hover:border-zinc-400"
                          }`}
                          title="Previous Episode (-1)"
                        >
                          −1
                        </button>
                        <button
                          type="button"
                          onClick={() => onStepEpisode(item.id, 1)}
                          disabled={currentEp >= totalEp}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#A78BFA] hover:bg-[#8B5CF6] hover:text-white disabled:opacity-30 disabled:border-zinc-700 disabled:bg-transparent disabled:text-zinc-500 disabled:cursor-not-allowed transition-all active:scale-95 cursor-pointer"
                          title="Next Episode (+1)"
                        >
                          +1
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Status Dropdown Selector */}
                <div className="relative">
                  <select
                    value={item.status}
                    onChange={(e) => onUpdateStatus(item.id, e.target.value)}
                    className={`appearance-none cursor-pointer text-xs font-medium px-2.5 py-1.5 pr-7 rounded-lg border ${statusBadgeClass} focus:outline-none transition-all`}
                  >
                    <option className={isDark ? "bg-[#121215] text-white" : "bg-white text-black"} value="Watching">
                      Watching
                    </option>
                    <option className={isDark ? "bg-[#121215] text-white" : "bg-white text-black"} value="Plan to Watch">
                      Plan to Watch
                    </option>
                    <option className={isDark ? "bg-[#121215] text-white" : "bg-white text-black"} value="Completed">
                      Completed
                    </option>
                  </select>
                  <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Subtle Delete Menu */}
                <button onClick={() => onDeleteTitle(item.id)} className="text-zinc-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-zinc-800/30 transition-all cursor-pointer" title="Remove title">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
