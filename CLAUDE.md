# Tyto workshop app

A phone-sized web prototype of the Tyto home-health app, rebuilt 1:1 from the client's Figma file for a live workshop demo. It runs in the browser preview and in the iOS Simulator (Safari). All data is dummy data.

@AGENTS.md

## Product

Tyto lets a family examine a patient at home with the Tyto device and share the result with a clinician. This prototype covers the **asthma management program**: a parent joins the program, picks which family member has asthma, answers a short asthma questionnaire, gets an asthma score out of 25, and is invited to try a guided lung exam.

Household in the demo data: Veronica, John, Melisandra, Arik. The signed-in parent is Aric.

## Run

- `npm run dev` serves on **http://localhost:3005** (the port is fixed in `package.json` and `.claude/launch.json`; keep them equal).
- Phone check: with the dev server running, `xcrun simctl openurl booted http://localhost:3005` opens the app in the iOS Simulator.
- Reset the demo state: open `http://localhost:3005/?reset=1`.

## Screens and routes

| Route | Screen | Figma node |
| --- | --- | --- |
| `/` | Home, first-time user | `0:22328` |
| `/care-center` | Care Center | `0:22341` |
| `/asthma` | Program welcome | `0:22246` |
| `/asthma/hub` | Onboarding hub, 4 states | `0:22255`, `0:22285`, `0:22315`, `0:22305` |
| `/asthma/select-member` | Select patient | `0:22266` |
| `/asthma/score` | Asthma score intro | `0:22919` |
| `/asthma/score/questions` | Questionnaire | `0:23043` |
| `/asthma/score/result` | Score result, 3 variants | `0:22992`, `0:23009`, `0:23026` |
| `/asthma/done` | Onboarding end | `0:22296` |

Figma file key: `tWINdl1pBLePcSRO8JjCAD`. The guided lung exam walkthrough (section `0:22354`) is **not** built.

## Layout rules

- The design frame is 375px wide. The app is a single phone column: full width on phones, centered with `max-w-[430px]` on wider screens. Never build a desktop layout.
- Use `min-h-dvh`, and pad for `env(safe-area-inset-*)`. The Figma status bar and home indicator are device chrome: do not render them.
- Touch targets are at least 44px.
- Overlays drawn in Figma (sheets, pop-ups) are interactions anchored to their trigger, never static elements.

## Code rules

- Next.js App Router, TypeScript, Tailwind v4. Design tokens live in `app/globals.css` under `@theme`; use the tokens, not raw hex values.
- Shared UI lives in `components/`. Reuse a component before creating a new one.
- Demo state (selected member, completed steps, latest score) lives in `lib/demo-store.tsx` and persists in `localStorage`.
- Demo data lives in `lib/data/`. `lib/data/asthma-scores.ts` holds each member's past scores; no screen shows that history yet.
- Figma assets are saved under `public/figma/` and used as files. Do not redraw or inline them.
- The questionnaire wording is our own demo text, not the licensed Asthma Control Test.
