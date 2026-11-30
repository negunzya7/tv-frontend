import React from "react";

export default function Footer({ isDark, onResetDemo }) {
  return (
    <footer className={`mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-3 ${isDark ? "border-[#27272A]" : "border-[#E4E4E7]"}`}>
      <span>[Marshall]</span>
      <span>[Thank You]</span>
    </footer>
  );
}
