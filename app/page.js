"use client";

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import TitleList from "./components/TitleList";
import AddTitleModal from "./components/AddTitleModal";
import EditEpisodeModal from "./components/EditEpisodeModal";
import Footer from "./components/Footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://tv-backend-pi.vercel.app";
const JSON_HEADERS = { "Content-Type": "application/json" };
const THEME_KEY = "marshall_theme_pref";

// DB deer baihgui talbaruudad (year, views) UI-d hereglegdeh default utga ogno
const normalize = (row) => ({
  year: "",
  views: "",
  ...row,
  watched: row.status === "Completed",
});

// Database deer hadgalagdah talbaruud
const toPayload = ({ title, type, genre, status, totalEp, currentEp }) => ({ title, type, genre, status, totalEp, currentEp });

const sameSaved = (a, b) => a.title === b.title && a.type === b.type && a.genre === b.genre && a.status === b.status && a.totalEp === b.totalEp && a.currentEp === b.currentEp;

export default function Page() {
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [activeStatus, setActiveStatus] = useState("All");
  const [activeGenre, setActiveGenre] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // READ: theme (localStorage) + titles (backend)
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) setIsDark(savedTheme === "dark");

    const loadTitles = async () => {
      try {
        const res = await fetch(`${API_URL}/movies`);
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const data = await res.json();
        setTitles(data.map(normalize));
        setError("");
      } catch (err) {
        console.error(err);
        setError("Could not load titles. Check that the backend is running on port 4000.");
      } finally {
        setLoading(false);
      }
    };
    loadTitles();
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
  };

  // UPDATE: UI-g tsagaa shinechilj, DB-d hadgalagdah talbar uurchlugdsun uyd PUT hiine
  const saveTitle = async (next) => {
    const previous = titles;
    const current = titles.find((t) => t.id === next.id);
    setTitles((list) => list.map((t) => (t.id === next.id ? next : t)));

    if (current && sameSaved(current, next)) return;

    try {
      const res = await fetch(`${API_URL}/movies/${next.id}`, {
        method: "PUT",
        headers: JSON_HEADERS,
        body: JSON.stringify(toPayload(next)),
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      setError("");
    } catch (err) {
      console.error(err);
      setTitles(previous);
      setError("Could not save your changes. Please try again.");
    }
  };

  const updateItem = (id, compute) => {
    const item = titles.find((t) => t.id === id);
    if (!item) return;
    const next = compute(item);
    if (next !== item) saveTitle(next);
  };

  // Step Episode (+1 / -1)
  const handleStepEpisode = (id, delta) => {
    updateItem(id, (item) => {
      if (item.type === "movie") return item;
      let newEp = (item.currentEp || 0) + delta;
      if (newEp < 0) newEp = 0;
      if (newEp > item.totalEp) newEp = item.totalEp;

      let newStatus = item.status;
      if (newEp === item.totalEp) newStatus = "Completed";
      else if (delta > 0 && newEp >= 1 && item.status === "Plan to Watch") newStatus = "Watching";
      else if (delta < 0 && newEp < item.totalEp && item.status === "Completed") newStatus = "Watching";

      return { ...item, currentEp: newEp, status: newStatus };
    });
  };

  // Manual Episode Update
  const handleSaveManualEp = (id, newEp) => {
    updateItem(id, (item) => {
      let newStatus = item.status;
      if (newEp === item.totalEp) newStatus = "Completed";
      else if (newEp > 0 && item.status === "Plan to Watch") newStatus = "Watching";
      return { ...item, currentEp: newEp, status: newStatus };
    });
  };

  // Movie Watched Toggle
  const handleToggleMovieWatched = (id, isChecked) => {
    updateItem(id, (item) => ({
      ...item,
      watched: isChecked,
      status: isChecked ? "Completed" : "Plan to Watch",
    }));
  };

  // Status Dropdown Change
  const handleUpdateStatus = (id, newStatus) => {
    updateItem(id, (item) => {
      if (item.type === "series") {
        let ep = item.currentEp;
        if (newStatus === "Completed") ep = item.totalEp;
        else if (newStatus === "Plan to Watch") ep = 0;
        else if (newStatus === "Watching" && ep === 0) ep = 1;
        return { ...item, status: newStatus, currentEp: ep };
      }
      return { ...item, status: newStatus, watched: newStatus === "Completed" };
    });
  };

  // DELETE
  const handleDeleteTitle = async (id) => {
    const previous = titles;
    setTitles((list) => list.filter((t) => t.id !== id));
    try {
      const res = await fetch(`${API_URL}/movies/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      setError("");
    } catch (err) {
      console.error(err);
      setTitles(previous);
      setError("Could not delete the title. Please try again.");
    }
  };

  // CREATE: modal ni POST-iig uuruu hiisen, end zovhon state-d nemne
  const handleAddTitle = (created) => {
    setTitles((list) => [normalize(created), ...list]);
  };

  // Reset: buh title-iig ustgaad 15 default-iig DB ruu dahin hadgalna
  const handleResetDemo = async () => {
    if (!confirm("Reset tracker to the 15 original curated titles?")) return;
    try {
      const del = await fetch(`${API_URL}/movies`, { method: "DELETE" });
      if (!del.ok) throw new Error(`Server responded with ${del.status}`);

      const created = [];
      for (const item of [...DEFAULT_TITLES].reverse()) {
        const res = await fetch(`${API_URL}/movies`, {
          method: "POST",
          headers: JSON_HEADERS,
          body: JSON.stringify(toPayload(item)),
        });
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        created.push(normalize({ ...item, ...(await res.json()) }));
      }
      setTitles(created.reverse());
      setError("");
    } catch (err) {
      console.error(err);
      setError("Could not reset the tracker. Please try again.");
    }
  };

  // Filter logic
  const filteredTitles = titles.filter((item) => {
    const matchStatus = activeStatus === "All" || item.status === activeStatus;
    const matchGenre = activeGenre === "All" || item.genre.toLowerCase() === activeGenre.toLowerCase();
    const matchSearch =
      searchQuery.trim() === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(item.year).includes(searchQuery);
    return matchStatus && matchGenre && matchSearch;
  });

  return (
    <div className={`min-h-screen antialiased transition-colors duration-200 selection:bg-[#8B5CF6] selection:text-white ${isDark ? "bg-[#0A0A0B] text-[#F4F4F5]" : "bg-[#F8F9FA] text-[#18181B]"}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Header isDark={isDark} toggleTheme={toggleTheme} searchQuery={searchQuery} setSearchQuery={setSearchQuery} onOpenAddModal={() => setIsAddModalOpen(true)} />

        <FilterBar isDark={isDark} titles={titles} activeStatus={activeStatus} setActiveStatus={setActiveStatus} activeGenre={activeGenre} setActiveGenre={setActiveGenre} />

        {error && (
          <div role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-10 text-center text-sm text-zinc-500">Loading titles...</p>
        ) : (
          <TitleList
            isDark={isDark}
            titles={filteredTitles}
            onStepEpisode={handleStepEpisode}
            onToggleMovieWatched={handleToggleMovieWatched}
            onUpdateStatus={handleUpdateStatus}
            onDeleteTitle={handleDeleteTitle}
            onOpenManualEdit={(item) => setEditingItem(item)}
          />
        )}

        <Footer isDark={isDark} onResetDemo={handleResetDemo} />
      </div>

      {isAddModalOpen && <AddTitleModal isDark={isDark} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddTitle} />}

      {editingItem && <EditEpisodeModal isDark={isDark} item={editingItem} onClose={() => setEditingItem(null)} onSave={handleSaveManualEp} />}
    </div>
  );
}
