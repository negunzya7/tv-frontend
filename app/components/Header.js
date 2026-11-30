"use client";

import React from "react";

export default function Header({ isDark, toggleTheme, searchQuery, setSearchQuery, onOpenAddModal }) {
  return (
    <header className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b ${isDark ? "border-[#27272A]" : "border-[#E4E4E7]"}`}>
      <div className="flex items-center justify-between sm:justify-start gap-4">
        <a href="#" className="flex items-center gap-2 group">
          <span className={`text-xl sm:text-2xl font-semibold tracking-tight ${isDark ? "text-white" : "text-[#18181B]"}`}>[Marshall]</span>
          <span className="text-xs uppercase tracking-widest px-2 py-0.5 rounded-full border border-[#8B5CF6]/40 text-[#8B5CF6] bg-[#8B5CF6]/10 font-medium">Tracker</span>
        </a>

        {/* Light/Dark Mode Switcher */}
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme"
          className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
            isDark ? "border-[#27272A] hover:border-zinc-500 text-zinc-400 hover:text-white" : "border-[#E4E4E7] hover:border-zinc-400 text-zinc-500 hover:text-zinc-900 bg-white"
          }`}
        >
          {isDark ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z"
              ></path>
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
            </svg>
          )}
        </button>
      </div>

      {/* Search & Add Actions */}
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1 sm:w-64">
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search titles..."
            className={`w-full border text-sm rounded-xl pl-9 pr-3 py-2 placeholder-zinc-500 focus:outline-none focus:border-[#8B5CF6] transition-all duration-200 ${
              isDark ? "bg-[#121215] border-[#27272A] text-[#F4F4F5]" : "bg-white border-[#E4E4E7] text-[#18181B]"
            }`}
          />
        </div>
        <button
          onClick={onOpenAddModal}
          type="button"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8B5CF6] text-white text-sm font-medium hover:bg-[#7C3AED] active:scale-95 transition-all duration-200 shadow-sm cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
          </svg>
          <span>Add</span>
        </button>
      </div>
    </header>
  );
}
