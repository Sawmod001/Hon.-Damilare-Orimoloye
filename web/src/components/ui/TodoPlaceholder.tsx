/**
 * TodoPlaceholder
 *
 * Renders a visible .todo marker in development and preview.
 * In a production build (NODE_ENV === 'production' && ALLOW_TODO !== '1'),
 * rendering this component throws an error, causing the build to fail.
 * This ensures no placeholder content ships live by accident.
 *
 * Usage:
 *   <TodoPlaceholder type="content" label="Hero photo" />
 *   <TodoPlaceholder type="legal" label="Privacy policy text" inline />
 *
 * Types: "content" | "brand" | "legal" | "tech"
 * All usages are automatically logged to docs/14-open-items.md (manual process;
 * this component makes the need visible at runtime and in builds).
 */

type TodoType = "content" | "brand" | "legal" | "tech";

interface TodoPlaceholderProps {
  type: TodoType;
  label: string;
  /** If true, renders inline (span). Otherwise renders as a div block. */
  inline?: boolean;
}

export default function TodoPlaceholder({ type, label, inline = false }: TodoPlaceholderProps) {
  // Production build guard — throw to fail the build unless ALLOW_TODO=1.
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_TODO !== "1"
  ) {
    throw new Error(
      `[TodoPlaceholder] Production build contains unresolved placeholder: ` +
        `TODO(${type}): ${label}. ` +
        `Resolve this item or set ALLOW_TODO=1 for preview deployments.`
    );
  }

  const text = `TODO(${type}): ${label}`;
  const Tag = inline ? "span" : "div";

  return (
    <Tag
      className="todo"
      aria-label={`Placeholder: ${text}`}
      data-todo-type={type}
      data-todo-label={label}
      role={inline ? undefined : "note"}
    >
      {text}
    </Tag>
  );
}
