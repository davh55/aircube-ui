import type { ElementType, ReactNode } from "react";

export interface NavItem {
  /** Stable key (also used to derive the avatar/active match). */
  key: string;
  label: ReactNode;
  href: string;
  /** Glyph or icon node shown before the label. */
  icon?: ReactNode;
  /** Count/indicator on the right of the item. */
  badge?: ReactNode;
  /** Links to a sister surface (rendered with rel/target by the app if needed). */
  external?: boolean;
  active?: boolean;
}

export interface NavGroup {
  /** Section heading (e.g. "Opérations"). Omit for an ungrouped block. */
  label?: string;
  items: NavItem[];
}

export interface AppShellUser {
  name: string;
  role?: string;
  /** Two-letter avatar; falls back to the first two letters of `name`. */
  initials?: string;
}

export interface AppShellProps {
  /** Wordmark / logo node. Defaults to the "aircube · OS" lockup. */
  brand?: ReactNode;
  nav: NavGroup[];
  user?: AppShellUser;
  /** Left side of the topbar (the current module name). */
  moduleTitle?: ReactNode;
  /** Right side of the topbar (search, actions, status pills). */
  topRight?: ReactNode;
  /** Link component to render nav items with (e.g. next/link). Defaults to <a>. */
  linkComponent?: ElementType;
  /**
   * "light" (default), "dark", or "auto". `auto` follows the OS appearance via
   * the prefers-color-scheme media query (which itself can be time-scheduled by
   * the OS). Sets data-theme on the shell root.
   */
  theme?: "light" | "dark" | "auto";
  children: ReactNode;
}

function defaultBrand(): ReactNode {
  return (
    <>
      <span className="acx-brand__dot" />
      <span>aircube</span>
      <span className="acx-brand__sub">OS</span>
    </>
  );
}

/**
 * The Aircube OS shell: a left sidebar (brand, grouped nav, signed-in user) and
 * a main column (topbar + scrollable content). Presentational and server-safe —
 * it holds no state; the app passes the active item and renders module content
 * as children. Import the stylesheet once at the app root:
 *   import "@aircube/ui/styles.css";
 */
export function AppShell({
  brand,
  nav,
  user,
  moduleTitle,
  topRight,
  linkComponent,
  theme = "light",
  children,
}: AppShellProps) {
  const Link: ElementType = linkComponent ?? "a";
  return (
    <div className="acx-shell" data-theme={theme}>
      <aside className="acx-side">
        <div className="acx-brand">{brand ?? defaultBrand()}</div>
        <nav className="acx-nav">
          {nav.map((group, gi) => (
            <div key={group.label ?? `g${gi}`}>
              {group.label ? <div className="acx-grp">{group.label}</div> : null}
              {group.items.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={"acx-item" + (item.active ? " acx-item--active" : "")}
                  {...(item.external ? { rel: "noreferrer" } : {})}
                >
                  {item.icon != null ? <span className="acx-item__ic">{item.icon}</span> : null}
                  <span>{item.label}</span>
                  {item.badge != null ? <span className="acx-item__badge">{item.badge}</span> : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        {user ? (
          <div className="acx-you">
            <span className="acx-you__av">
              {user.initials ?? user.name.slice(0, 2).toUpperCase()}
            </span>
            <div>
              {user.name}
              {user.role ? (
                <>
                  <br />
                  <span className="acx-you__role">{user.role}</span>
                </>
              ) : null}
            </div>
          </div>
        ) : null}
      </aside>
      <div className="acx-main">
        <div className="acx-top">
          {moduleTitle != null ? <div className="acx-top__title">{moduleTitle}</div> : null}
          {topRight != null ? <div className="acx-top__right">{topRight}</div> : null}
        </div>
        <div className="acx-content">{children}</div>
      </div>
    </div>
  );
}
