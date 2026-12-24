"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[#F3ECE0]/12 bg-[#110D0A] py-7 text-[#F3ECE0]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C8BBA8]/75 sm:flex-row sm:items-center sm:px-8">
        <p>MR EAGLE © {year}</p>
        <p>MARKETING STRATEGY · POSITIONING, GTM &amp; GROWTH</p>
      </div>
    </footer>
  );
}
