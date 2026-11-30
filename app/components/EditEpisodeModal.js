"use client";

import React, { useState } from "react";

export default function EditEpisodeModal({ isDark, item, onClose, onSave }) {
  const [epVal, setEpVal] = useState(item.currentEp || 0);

  const handleSave = () => {
    let val = parseInt(epVal, 10);
    if (isNaN(val) || val < 0) val = 0;
    if (val > item.totalEp) val = item.totalEp;
    onSave(item.id, val);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`border rounded-2xl w-full max-w-xs p-5 shadow-2xl relative ${isDark ? "bg-[#121215] border-[#27272A]" : "bg-white border-[#E4E4E7]"}`}>
        <h4 className={`text-sm font-semibold mb-2 ${isDark ? "text-white" : "text-[#18181B]"}`}>Edit Episode: {item.title}</h4>
        <p className="text-xs text-zinc-400 mb-3">Jump directly to the episode you have watched:</p>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-zinc-400 font-medium">Ep</span>
          <input
            type="number"
            min="0"
            max={item.totalEp}
            value={epVal}
            onChange={(e) => setEpVal(e.target.value)}
            autoFocus
            className={`flex-1 border text-sm rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#8B5CF6] tabular-nums font-medium ${
              isDark ? "bg-[#18181C] border-[#27272A] text-white" : "bg-zinc-50 border-[#E4E4E7] text-[#18181B]"
            }`}
          />
          <span className="text-sm text-zinc-500 font-medium">/ {item.totalEp}</span>
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-zinc-500 cursor-pointer">
            Cancel
          </button>
          <button onClick={handleSave} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#8B5CF6] text-white hover:bg-[#7C3AED] cursor-pointer">
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
