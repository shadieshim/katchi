"use client";

import { Bell } from "lucide-react";
import type { Language } from "@/lib/types";

interface AppHeaderProps {
  targetLanguage: Language;
  onToggleLanguage: () => void;
  hasNotification?: boolean;
}

export default function AppHeader({
  targetLanguage,
  onToggleLanguage,
  hasNotification = false,
}: AppHeaderProps) {
  const langLabel =
    targetLanguage === "korean" ? "Learning Korean" : "Learning English";
  const langPill =
    targetLanguage === "korean" ? "EN → KR" : "KR → EN";

  return (
    <header className="flex items-center justify-between border-b border-grey-light bg-white px-4 py-3 shrink-0">
      <span
        className="text-[30px] font-bold leading-[36px] tracking-[-0.6px] text-brand"
        aria-label="Katchi"
      >
        katchi
      </span>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleLanguage}
          className="flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-tint px-3 py-1 transition-opacity active:opacity-70"
          aria-label={`Switch language mode. Currently ${langLabel}`}
        >
          <span className="text-xs font-semibold text-brand">{langPill}</span>
        </button>

        <button
          className="relative flex h-8 w-9 items-center justify-center rounded-md transition-opacity active:opacity-70"
          aria-label={hasNotification ? "Notifications (unread)" : "Notifications"}
        >
          <Bell size={18} className="text-grey-dark" strokeWidth={1.5} />
          {hasNotification && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full border-2 border-white bg-danger" />
          )}
        </button>
      </div>
    </header>
  );
}
