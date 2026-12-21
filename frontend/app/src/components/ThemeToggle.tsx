"use client";

import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={onToggle}
      className={`relative flex h-9 w-[68px] cursor-pointer items-center rounded-full border-2 p-1 transition-colors duration-300 ${
        isDark
          ? "border-white/90 bg-zinc-900"
          : "border-zinc-900 bg-white"
      }`}
    >
      {/* Ícono de luna (lado izquierdo en modo oscuro) */}
      <Moon
        className={`absolute left-2 h-4 w-4 transition-opacity duration-300 ${
          isDark ? "fill-white text-white opacity-100" : "opacity-0"
        }`}
      />

      {/* Ícono de sol (lado derecho en modo claro) */}
      <Sun
        className={`absolute right-2 h-4 w-4 transition-opacity duration-300 ${
          isDark ? "opacity-0" : "text-zinc-900 opacity-100"
        }`}
      />

      {/* Círculo deslizable */}
      <span
        className={`h-6 w-6 rounded-full border-2 transition-transform duration-300 ease-in-out ${
          isDark
            ? "translate-x-[32px] border-white bg-zinc-900"
            : "translate-x-0 border-zinc-900 bg-white"
        }`}
      />
    </button>
  );
}