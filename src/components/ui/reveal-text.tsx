import type { CSSProperties } from "react";

export function RevealText({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="reveal-word">
        <span style={{ "--word-index": start + index } as CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}
