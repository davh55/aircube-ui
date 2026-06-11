import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
function defaultBrand() {
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: "acx-brand__dot" }), _jsx("span", { children: "aircube" }), _jsx("span", { className: "acx-brand__sub", children: "OS" })] }));
}
/**
 * The Aircube OS shell: a left sidebar (brand, grouped nav, signed-in user) and
 * a main column (topbar + scrollable content). Presentational and server-safe —
 * it holds no state; the app passes the active item and renders module content
 * as children. Import the stylesheet once at the app root:
 *   import "@aircube/ui/styles.css";
 */
export function AppShell({ brand, nav, user, moduleTitle, topRight, linkComponent, theme = "light", children, }) {
    const Link = linkComponent ?? "a";
    return (_jsxs("div", { className: "acx-shell", "data-theme": theme === "dark" ? "dark" : undefined, children: [_jsxs("aside", { className: "acx-side", children: [_jsx("div", { className: "acx-brand", children: brand ?? defaultBrand() }), _jsx("nav", { className: "acx-nav", children: nav.map((group, gi) => (_jsxs("div", { children: [group.label ? _jsx("div", { className: "acx-grp", children: group.label }) : null, group.items.map((item) => (_jsxs(Link, { href: item.href, className: "acx-item" + (item.active ? " acx-item--active" : ""), ...(item.external ? { rel: "noreferrer" } : {}), children: [item.icon != null ? _jsx("span", { className: "acx-item__ic", children: item.icon }) : null, _jsx("span", { children: item.label }), item.badge != null ? _jsx("span", { className: "acx-item__badge", children: item.badge }) : null] }, item.key)))] }, group.label ?? `g${gi}`))) }), user ? (_jsxs("div", { className: "acx-you", children: [_jsx("span", { className: "acx-you__av", children: user.initials ?? user.name.slice(0, 2).toUpperCase() }), _jsxs("div", { children: [user.name, user.role ? (_jsxs(_Fragment, { children: [_jsx("br", {}), _jsx("span", { className: "acx-you__role", children: user.role })] })) : null] })] })) : null] }), _jsxs("div", { className: "acx-main", children: [_jsxs("div", { className: "acx-top", children: [moduleTitle != null ? _jsx("div", { className: "acx-top__title", children: moduleTitle }) : null, topRight != null ? _jsx("div", { className: "acx-top__right", children: topRight }) : null] }), _jsx("div", { className: "acx-content", children: children })] })] }));
}
