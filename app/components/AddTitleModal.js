"use client";

import React, { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://tv-backend-pi.vercel.app";

export default function AddTitleModal({ isDark, onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Drama");
  const [year, setYear] = useState(2024);
  const [type, setType] = useState("series");
  const [totalEp, setTotalEp] = useState(10);
  const [status, setStatus] = useState("Plan to Watch");
  const [views, setViews] = useState("32M views");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;

    const isMovie = type === "movie";
    const parsedTotalEp = isMovie ? 1 : parseInt(totalEp, 10) || 10;

    let currentEp = 0;
    let watched = false;

    if (status === "Completed") {
      currentEp = parsedTotalEp;
      watched = true;
    } else if (status === "Watching") {
      currentEp = isMovie ? 0 : 1;
    }

    const payload = {
      title: title.trim(),
      type,
      genre,
      year: parseInt(year, 10) || 2024,
      views: views.trim() || "10M views",
      totalEp: parsedTotalEp,
      currentEp,
      watched,
      status,
    };

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/movies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();
      const created = data?.data ?? data;

      // Backend may return `_id` (MongoDB) or `id`; the UI uses `id`.
      onAdd({
        ...payload,
        ...created,
        id: String(created.id ?? created._id ?? Date.now()),
      });
      onClose();
    } catch (err) {
      console.error("Failed to save title:", err);
      setError("Could not save the title. Check that the backend is running on port 4000 and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `w-full border text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-[#8B5CF6] ${
    isDark ? "bg-[#18181C] border-[#27272A] text-white placeholder-zinc-500" : "bg-zinc-50 border-[#E4E4E7] text-[#18181B] placeholder-zinc-400"
  }`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`border rounded-2xl w-full max-w-md p-6 shadow-2xl relative ${isDark ? "bg-[#121215] border-[#27272A]" : "bg-white border-[#E4E4E7]"}`}>
        <div className={`flex items-center justify-between pb-4 border-b ${isDark ? "border-[#27272A]" : "border-[#E4E4E7]"}`}>
          <h3 className={`text-base font-semibold ${isDark ? "text-white" : "text-[#18181B]"}`}>Add to Watchlist</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-500 p-1 rounded-lg cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Title Name</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Severance, Succession, Oppenheimer" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Genre</label>
              <select value={genre} onChange={(e) => setGenre(e.target.value)} className={inputClass}>
                {["Drama", "Sci-Fi", "Thriller", "Action", "Comedy", "Crime", "Romance", "Fantasy", "Horror"].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Release Year</label>
              <input type="number" value={year} onChange={(e) => setYear(e.target.value)} min="1950" max="2030" className={`${inputClass} tabular-nums`} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Content Type & Length</label>
            <div className="flex items-center gap-4 mb-2">
              <label className={`flex items-center gap-2 text-sm cursor-pointer ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                <input type="radio" value="series" checked={type === "series"} onChange={() => setType("series")} className="accent-[#8B5CF6]" />
                <span>Series / Show</span>
              </label>
              <label className={`flex items-center gap-2 text-sm cursor-pointer ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                <input type="radio" value="movie" checked={type === "movie"} onChange={() => setType("movie")} className="accent-[#8B5CF6]" />
                <span>Movie (Single Part)</span>
              </label>
            </div>
            {type === "series" && (
              <div>
                <label className="block text-[11px] text-zinc-500 mb-1">Total Episodes</label>
                <input type="number" value={totalEp} onChange={(e) => setTotalEp(e.target.value)} min="1" max="999" className={`${inputClass} tabular-nums`} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Initial Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputClass}>
                <option value="Plan to Watch">Plan to Watch</option>
                <option value="Watching">Watching</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Approx. Global Views</label>
              <input type="text" value={views} onChange={(e) => setViews(e.target.value)} placeholder="e.g. 35M views" className={inputClass} />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="pt-3 flex justify-end gap-2.5">
            <button type="button" onClick={onClose} disabled={submitting} className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:text-zinc-500 cursor-pointer disabled:opacity-50">
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Saving..." : "Save Title"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
