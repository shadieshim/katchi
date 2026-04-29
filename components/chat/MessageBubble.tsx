import CoachTip from "./CoachTip";
import type { Message } from "@/lib/types";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export default function MessageBubble({
  message,
  isStreaming = false,
}: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[78%] rounded-[18px] px-4 py-2.5 text-[15px] leading-[22px] ${
          isUser
            ? "rounded-br-[4px] bg-brand text-white"
            : "rounded-bl-[4px] border border-grey-light bg-white text-navy"
        }`}
      >
        {message.content}
        {isStreaming && !message.content && (
          <span className="inline-flex gap-1 py-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-grey-mid [animation-delay:0ms]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-grey-mid [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-grey-mid [animation-delay:300ms]" />
          </span>
        )}
      </div>

      {message.notes && message.notes.length > 0 && (
        <div className="flex w-full max-w-[85%] flex-col gap-1.5">
          {message.notes.map((note, i) => (
            <CoachTip key={i} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
