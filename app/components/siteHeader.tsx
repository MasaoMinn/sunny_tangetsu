"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./languageProvider";
import { locales, type Locale } from "../i18n/translations";

type OpenMenu = "language" | "more" | null;

const PANEL_CLOSE_DISTANCE = 48;
const GITHUB_URL = "https://github.com/kinotsuki1024";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      fill="currentColor"
    >
      <path d="M5.4 7.3a1 1 0 0 1 1.4 0L10 10.5l3.2-3.2a1 1 0 0 1 1.4 1.4l-3.9 3.9a1 1 0 0 1-1.4 0L5.4 8.7a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}

export default function SiteHeader() {
  const { locale, setLocale, resource } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const languagePanelRef = useRef<HTMLDivElement | null>(null);
  const morePanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current) {
        return;
      }
      if (!wrapperRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!openMenu) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const panel =
        openMenu === "language" ? languagePanelRef.current : morePanelRef.current;

      if (!panel) {
        return;
      }

      const rect = panel.getBoundingClientRect();
      const dx =
        event.clientX < rect.left
          ? rect.left - event.clientX
          : event.clientX > rect.right
          ? event.clientX - rect.right
          : 0;
      const dy =
        event.clientY < rect.top
          ? rect.top - event.clientY
          : event.clientY > rect.bottom
          ? event.clientY - rect.bottom
          : 0;

      if (Math.hypot(dx, dy) > PANEL_CLOSE_DISTANCE) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [openMenu]);

  return (
    <header className="fixed inset-x-0 top-0 z-[70] isolate border-b bg-[var(--surface)] backdrop-blur-md [border-color:var(--border-color)]">
      {openMenu ? (
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setOpenMenu(null)}
          className="fixed inset-x-0 bottom-0 top-16 z-[71] bg-[color-mix(in_oklab,var(--background)_78%,transparent)] backdrop-blur-[1.5px]"
        />
      ) : null}

      <div className="relative z-[72] mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={resource.common.homeLinkAriaLabel}
          className="inline-flex items-center gap-3 rounded-xl px-1 py-1 transition-colors hover:bg-[var(--surface-elevated)]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-bold text-[var(--accent-contrast)] shadow-sm">
            M
          </span>
          <span className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
            {resource.common.appTitle}
          </span>
        </Link>

        <div
          ref={wrapperRef}
          className="flex items-center gap-2 text-sm text-[var(--text-muted)]"
        >
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--surface-elevated)]"
              onClick={() =>
                setOpenMenu((prev) => (prev === "language" ? null : "language"))
              }
              aria-haspopup="menu"
              aria-expanded={openMenu === "language"}
            >
              {resource.common.languageLabel}
              <ChevronIcon open={openMenu === "language"} />
            </button>

            {openMenu === "language" ? (
              <div
                ref={languagePanelRef}
                role="menu"
                className="absolute right-0 z-[73] mt-2 w-40 rounded-xl border bg-[var(--surface)] p-1 shadow-lg [border-color:var(--border-color)]"
              >
                {locales.map((option) => {
                  const selected = option === locale;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        setLocale(option as Locale);
                        setOpenMenu(null);
                      }}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                          : "text-[var(--text-muted)] hover:bg-[var(--surface-elevated)]"
                      }`}
                    >
                      {resource.common.languageNames[option]}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--surface-elevated)]"
              onClick={() => setOpenMenu((prev) => (prev === "more" ? null : "more"))}
              aria-haspopup="menu"
              aria-expanded={openMenu === "more"}
            >
              {resource.common.moreLabel}
              <ChevronIcon open={openMenu === "more"} />
            </button>

            {openMenu === "more" ? (
              <div
                ref={morePanelRef}
                role="menu"
                className="absolute right-0 z-[73] mt-2 w-56 rounded-xl border bg-[var(--surface)] p-1 shadow-lg [border-color:var(--border-color)]"
              >
                <div className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Theme
                </div>
                <div className="grid grid-cols-2 gap-1 px-1 pb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTheme("light");
                      setOpenMenu(null);
                    }}
                    className={`rounded-md px-2 py-2 text-xs font-medium transition-colors ${
                      resolvedTheme === "light"
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-elevated)]"
                    }`}
                  >
                    {resource.common.themeLightLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTheme("dark");
                      setOpenMenu(null);
                    }}
                    className={`rounded-md px-2 py-2 text-xs font-medium transition-colors ${
                      resolvedTheme === "dark"
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-elevated)]"
                    }`}
                  >
                    {resource.common.themeDarkLabel}
                  </button>
                </div>
                <div className="my-1 h-px bg-[var(--border-color)]" />
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)]"
                  role="menuitem"
                  onClick={() => setOpenMenu(null)}
                >
                  {resource.common.githubLabel}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
