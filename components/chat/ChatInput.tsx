"use client";

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function ChatInput({
  onSend,
  disabled = false,
  placeholder = "Type a message...",
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="shrink-0 border-t border-grey-light bg-white px-4 pb-8 pt-3">
      <div className="flex items-end gap-2 rounded-xl border border-grey-light bg-grey-subtle px-3 py-2">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="flex-1 resize-none bg-transparent text-[15px] leading-[22px] text-navy placeholder:text-grey-mid focus:outline-none disabled:opacity-50"
          style={{ minHeight: "22px" }}
        />
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition-opacity disabled:opacity-40 active:opacity-80"
          aria-label="Send message"
        >
          <Send size={15} strokeWidth={2} />
        </button>
      </div>
      <p className="mt-1.5 text-center text-[11px] text-grey-mid">
        Shift + Enter for new line
      </p>
    </div>
  );
}
