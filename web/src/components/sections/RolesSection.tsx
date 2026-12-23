/**
 * RolesSection — A24 §2.4 "Roles / Where he serves".
 * Shows the three documented lines; anything not client-confirmed carries a
 * visible TODO (AGENTS rule 14). CMS siteSettings.roles wins when present.
 *
 * Note from A24: "Party responsibilities and government appointments are
 * listed separately." (counsel to review)
 */

import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./RolesSection.module.css";

interface Role {
  title: string;
  organisation: string;
  period?: string | undefined;
}

interface RolesSectionProps {
  roles: Role[];
}

type FallbackRow =
  | { kind: "role"; title: string; organisation: string; sinceLabel: string; todo: string }
  | { kind: "todo"; todo: string };

// Static fallback: A24 §2.4. Only the APC Youth Leader title is verified
// (S9); the SSA Sports and LSFA lines are documented but need a current
// confirmation, so they carry TODO markers.
const FALLBACK_ROWS: FallbackRow[] = [
  {
    kind: "role",
    title: "Youth Leader",
    organisation: "APC Lagos State",
    sinceLabel: "Since",
    todo: "Date the youth leader role began",
  },
  {
    kind: "role",
    title: "Senior Special Assistant to the Lagos State Governor on Sports",
    organisation: "Lagos State Government",
    sinceLabel: "Documented to",
    todo: "Confirm the SSA Sports appointment is still current (documented to 28 December 2025)",
  },
  {
    kind: "role",
    title: "Board member",
    organisation: "Lagos State Football Association",
    sinceLabel: "Documented to",
    todo: "Confirm the LSFA board seat is still current (documented to July 2024)",
  },
];

export default function RolesSection({ roles }: RolesSectionProps) {
  const displayRoles = roles.length > 0 ? roles : null;

  return (
    <section className={styles.section} aria-labelledby="roles-heading">
      <div className="container">
        <p className={`eyebrow ${styles.eyebrow}`}>Current roles</p>
        <h2 id="roles-heading" className={styles.heading}>
          Where he serves
        </h2>

        {displayRoles ? (
          <ul role="list" className={styles.list}>
            {displayRoles.map((role, i) => (
              <li key={i} className={styles.row}>
                <span className={styles.roleTitle}>{role.title}</span>
                <span className={styles.sep} aria-hidden="true">·</span>
                <span className={styles.org}>{role.organisation}</span>
                {role.period && (
                  <>
                    <span className={styles.sep} aria-hidden="true">·</span>
                    <span className={styles.period}>Since {role.period}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <ul role="list" className={styles.list}>
            {FALLBACK_ROWS.map((row) =>
              row.kind === "role" ? (
                <li key={row.title} className={styles.row}>
                  <span className={styles.roleTitle}>{row.title}</span>
                  <span className={styles.sep} aria-hidden="true">·</span>
                  <span className={styles.org}>{row.organisation}</span>
                  <span className={styles.sep} aria-hidden="true">·</span>
                  <span className={styles.period}>
                    {row.sinceLabel}{" "}
                    <TodoPlaceholder type="content" label={row.todo} inline />
                  </span>
                </li>
              ) : (
                <li key={row.todo} className={styles.row}>
                  <TodoPlaceholder type="content" label={row.todo} />
                </li>
              ),
            )}
          </ul>
        )}

        <p className={styles.note}>
          Party responsibilities and government appointments are listed
          separately. (Counsel to review.)
        </p>
      </div>
    </section>
  );
}
