# Aircube OS — Design System

The shared look for the unified internal apps (admin · bot · cleaning · owners).
Validated direction: **V1 light** — a clean, functional internal tool with the
Aircube brand as an accent, not the full luxury beige of the guest site.

Shipped as `@aircube/ui`: `styles.css` (tokens + components) + `<AppShell>`.

## Principles

- **Tool first, brand as accent.** Neutral canvas for dense data (inbox, calendar,
  tables); laiton (brass) for active states and CTAs; encre (ink) for text. The
  guest site keeps the warm ivory/serif; the OS does not.
- **Sidebar, not header tabs.** Left sidebar scales to 12+ modules with groups,
  role-gating, and a collapse later. Header tabs saturate past ~8 items.
- **One type system.** Inter for all UI/data. Cormorant (serif) only for the rare
  large heading, via `.acx-serif` — never for body or dense content.

## Tokens (CSS variables)

Light is default. Add `data-theme="dark"` on a parent for the dark theme.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ac-bg` | `#f7f6f3` | `#17130d` | app background |
| `--ac-sidebar-bg` | `#ffffff` | `#120f0a` | sidebar |
| `--ac-surface` | `#ffffff` | `#211b13` | topbar, cards, panels |
| `--ac-surface-2` | `#faf7f1` | `#2a2218` | hover / active-subtle |
| `--ac-text` | `#231d15` | `#efe9dc` | primary text |
| `--ac-text-soft` | `#5b5345` | `#bcb09a` | nav items, secondary |
| `--ac-text-muted` | `#9c8d72` | `#9b8e76` | labels, meta |
| `--ac-line` | `#e7decf` | `#3a3024` | borders |
| `--ac-brass` | `#a9823c` | `#cda75f` | accent, CTA, active icon |
| `--ac-active-bg` | `#231d15` | `#cda75f` | active nav item bg |

Radius `--ac-radius: 8px`. Fonts `--ac-font` (Inter), `--ac-serif` (Cormorant).

## Components (classes in `styles.css`)

- **Shell**: `.acx-shell` → `.acx-side` (`.acx-brand`, `.acx-nav`, `.acx-grp`,
  `.acx-item`/`--active`, `.acx-item__ic`/`__badge`, `.acx-you`) + `.acx-main`
  (`.acx-top`/`__title`/`__right`, `.acx-content`).
- **Primitives**: `.acx-search`, `.acx-pill`, `.acx-card`, `.acx-btn`/`--primary`/
  `--secondary`, `.acx-badge`, `.acx-kv`, `.acx-serif`.

Module-specific UI (inbox bubbles, calendar grid, tables) lives in each module and
consumes the tokens — it does not belong in the shared shell.

## Usage

```tsx
import { AppShell } from "@aircube/ui";
import "@aircube/ui/styles.css";
import Link from "next/link";

<AppShell
  nav={[
    { label: "Opérations", items: [
      { key: "inbox", label: "Inbox", href: "/inbox", icon: "✉", badge: 7, active: true },
      { key: "resa", label: "Réservations", href: "/reservations", icon: "▦" },
    ]},
  ]}
  user={{ name: "David Hodara", role: "superadmin" }}
  moduleTitle="Inbox"
  topRight={<input className="acx-search" placeholder="Rechercher…" />}
  linkComponent={Link}
>
  {/* module content */}
</AppShell>
```

`AppShell` is presentational and server-safe (no state). Pass the active item and
the link component (`next/link`); render module content as children. The Inter
font is loaded by the consuming app (`next/font` or a `<link>`); the package only
references `--ac-font`.

## Rollout

1. `@aircube/ui` — this package (done).
2. Pilot on the **admin** (aircube-web): wrap the admin routes in `<AppShell>`.
3. Apply to bot · cleaning · owners as each is touched.
4. Build module UIs (Inbox first) natively inside the shell.

Consumed as a public HTTPS tarball, like `@aircube/guesty` and `@aircube/auth`:
`https://github.com/davh55/aircube-ui/archive/refs/heads/main.tar.gz`.
