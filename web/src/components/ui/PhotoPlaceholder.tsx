/**
 * PhotoPlaceholder
 * Navy panel with a visible TODO(content) marker.
 * Used wherever a real photo is needed but not yet supplied.
 * Never ships to production — the TodoPlaceholder build guard fires first.
 *
 * Props:
 *   label    — describes what photo is needed (shown in the placeholder)
 *   aspectRatio — one of the ratios defined in PhotoPlaceholder.module.css.
 *                 Declared as classes rather than an inline style attribute
 *                 because the CSP (src/lib/security/cspNonce.ts) does not
 *                 allow style attributes: style-src is nonce-only.
 *   className   — optional extra class
 */

import TodoPlaceholder from "./TodoPlaceholder";
import styles from "./PhotoPlaceholder.module.css";

type AspectRatio = "16 / 9" | "4 / 3" | "4 / 5";

const RATIO_CLASS: Record<AspectRatio, string> = {
  "16 / 9": styles.ratio16x9 ?? "",
  "4 / 3": styles.ratio4x3 ?? "",
  "4 / 5": styles.ratio4x5 ?? "",
};

interface PhotoPlaceholderProps {
  label: string;
  aspectRatio?: AspectRatio | undefined;
  className?: string | undefined;
}

export default function PhotoPlaceholder({
  label,
  aspectRatio = "16 / 9",
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      className={[styles.placeholder, RATIO_CLASS[aspectRatio], className]
        .filter(Boolean)
        .join(" ")}
      role="img"
      aria-label={`Image placeholder: ${label}`}
    >
      <div className={styles.inner}>
        <TodoPlaceholder type="content" label={`${label} (original photo, see docs/21)`} />
      </div>
    </div>
  );
}
