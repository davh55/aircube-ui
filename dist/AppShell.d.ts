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
/**
 * The Aircube OS shell: a left sidebar (brand, grouped nav, signed-in user) and
 * a main column (topbar + scrollable content). Presentational and server-safe —
 * it holds no state; the app passes the active item and renders module content
 * as children. Import the stylesheet once at the app root:
 *   import "@aircube/ui/styles.css";
 */
export declare function AppShell({ brand, nav, user, moduleTitle, topRight, linkComponent, theme, children, }: AppShellProps): import("react").JSX.Element;
