/**
 * PhotoPlaceholder
 * Navy panel with a visible TODO(content) marker.
 * Used wherever a real photo is needed but not yet supplied.
 * Never ships to production — the TodoPlaceholder build guard fires first.
 *
 * Props:
 *   label    — describes what photo is needed (shown in the placeholder)
 *   aspectRatio — CSS aspect-ratio value, e.g. "16/9", "4/5", "4/3"
 *   className   — optional extra class
 */

import TodoPlaceholder from "./TodoPlaceholder";
import styles from "./PhotoPlaceholder.module.css";

interface PhotoPlaceholderProps {
  label: string;
  aspectRatio?: string | undefined;
  className?: string | undefined;
}

export default function PhotoPlaceholder({
  label,
  aspectRatio = "16 / 9",
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      className={[styles.placeholder, className].filter(Boolean).join(" ")}
      style={{ aspectRatio }}
      role="img"
      aria-label={`Image placeholder: ${label}`}
    >
      <div className={styles.inner}>
        <TodoPlaceholder type="content" label={`${label} (original photo, see docs/21)`} />
      </div>
    </div>
  );
}
