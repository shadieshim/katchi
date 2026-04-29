import { Volume2, BookOpen, MessageCircle } from "lucide-react";
import type { CoachNote } from "@/lib/types";

const CONFIG = {
  tip: {
    icon: Volume2,
    label: "Pronunciation",
    bg: "bg-[#EFF6FF]",
    border: "border-[#BFDBFE]",
    iconColor: "text-[#2563EB]",
    labelColor: "text-[#1D4ED8]",
    textColor: "text-[#1E3A5F]",
  },
  grammar: {
    icon: BookOpen,
    label: "Grammar note",
    bg: "bg-brand-tint",
    border: "border-brand-border",
    iconColor: "text-brand-secondary",
    labelColor: "text-brand",
    textColor: "text-navy",
  },
  prompt: {
    icon: MessageCircle,
    label: "Keep it going",
    bg: "bg-[#FFFBEB]",
    border: "border-[#FDE68A]",
    iconColor: "text-[#D97706]",
    labelColor: "text-[#92400E]",
    textColor: "text-[#78350F]",
  },
};

interface CoachTipProps {
  note: CoachNote;
}

export default function CoachTip({ note }: CoachTipProps) {
  const { icon: Icon, label, bg, border, iconColor, labelColor, textColor } =
    CONFIG[note.type];

  return (
    <div
      className={`flex gap-3 rounded-lg border px-3 py-2.5 ${bg} ${border}`}
    >
      <div className="mt-0.5 shrink-0">
        <Icon size={15} className={iconColor} strokeWidth={1.75} />
      </div>
      <div>
        <p className={`mb-0.5 text-[11px] font-semibold uppercase tracking-wide ${labelColor}`}>
          {label}
        </p>
        <p className={`text-[13px] leading-[18px] ${textColor}`}>
          {note.content}
        </p>
      </div>
    </div>
  );
}
