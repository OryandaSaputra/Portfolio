"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

function subscribe() {
  return () => undefined;
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function PublicThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!mounted) {
    return (
      <div
        className="h-9 w-[76px] rounded-full border border-border/80 bg-card/70"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div className="theme-toggle" role="group" aria-label="Pilihan tema tampilan">
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Gunakan tema terang"
        aria-pressed={!isDark}
        title="Tema terang"
        className={!isDark ? "is-active" : ""}
      >
        <Sun className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Gunakan tema gelap"
        aria-pressed={isDark}
        title="Tema gelap"
        className={isDark ? "is-active" : ""}
      >
        <Moon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
