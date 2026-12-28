"use client";
import { useState, useEffect } from "react";
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function dismiss(e: KeyboardEvent) {
      if (open && e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu")?.focus();
      }
    }
    function outside(e: MouseEvent) {
      if (!(e.target as Element).closest("header")) setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("click", outside);
    };
  }, [open]);
  return (

      <header>
        <a href="#top">
          <img width="614" height="121" src="/brand/logo.svg" alt="Verdikt" />
        </a>
        <button
          id="menu"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "×" : "☰"}
        </button>
        <nav aria-label="Main"
          id="links"
          className={open ? "open" : ""}
          onClick={() => setOpen(false)}
        >
          <a href="#how">How it works</a>
          <a href="#uses">Use cases</a>
          <a href="#roadmap">Roadmap</a>
          <a className="btn" href="#investors">
            For investors ↗
          </a>
          <a className="btn primary" href="/app">
            Launch App ↗
          </a>
        </nav>
      </header>
  );
}
