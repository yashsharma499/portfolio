import type { CSSProperties } from "react";

type Props = {
  /** copy with the part that matters wrapped in **double asterisks** */
  text: string;
  className?: string;
  style?: CSSProperties;
};

/** Renders `**marked**` spans of a sentence as emphasised text. */
export default function Emphasis({ text, className = "font-semibold text-foreground", style }: Props) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className={className} style={style}>
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
