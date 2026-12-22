/**
 * RolesSection — 3 rows from CMS siteSettings.roles
 * Shows only confirmed current roles (docs/02, docs/14 item 23).
 * Falls back to static verified roles with TODO placeholders for unconfirmed fields.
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

// Static fallback: verified roles with placeholders for unconfirmed details
const FALLBACK_ROLES: Array<{ title: string; organisation: string; periodPlaceholder: boolean }> = [
  {
    title: "Youth Leader",
    organisation: "APC Lagos State",
    periodPlaceholder: true,
  },
];
// NOTE: SSA Sports is not shown until client confirms it is still current (docs/14 item 23)
// LSFA Board is not shown until client confirms (docs/14 item 23)

export default function RolesSection({ roles }: RolesSectionProps) {
  const displayRoles = roles.length > 0 ? roles : null;

  return (
    <section className={styles.section} aria-label="Current roles">
      <div className="container">
        <p className={`eyebrow ${styles.eyebrow}`}>Current roles</p>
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
            {FALLBACK_ROLES.map((role, i) => (
              <li key={i} className={styles.row}>
                <span className={styles.roleTitle}>{role.title}</span>
                <span className={styles.sep} aria-hidden="true">·</span>
                <span className={styles.org}>{role.organisation}</span>
                <span className={styles.sep} aria-hidden="true">·</span>
                <span className={styles.period}>
                  Since{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Date youth leader role began"
                    inline
                  />
                </span>
              </li>
            ))}
            <li className={styles.row}>
              <TodoPlaceholder
                type="content"
                label="Confirm if SSA to Governor on Sports is still current, with date range"
              />
            </li>
            <li className={styles.row}>
              <TodoPlaceholder
                type="content"
                label="Confirm if LSFA Board membership is still current"
              />
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}
