# Tyto workshop app

A phone-sized web prototype of the Tyto home-health app, rebuilt 1:1 from the client's Figma file for a live workshop demo. It runs in the browser preview, in the iOS Simulator (Safari), and as a native iOS app (a Capacitor wrapper in `ios/`). All data is dummy data.

@AGENTS.md

## Product

Tyto lets a family examine a patient at home with the Tyto device and share the result with a clinician. This prototype covers the **asthma management program**: a parent joins the program, picks which family member has asthma, answers a short asthma questionnaire, gets an asthma score out of 25, and is invited to try a guided lung exam.

Household in the demo data: Veronica, John, Melisandra, Arik. The signed-in parent is Aric.

## Run

- `npm run dev` serves on **http://localhost:3005** (the port is fixed in `package.json` and `.claude/launch.json`; keep them equal).
- Phone check: with the dev server running, `xcrun simctl openurl booted http://localhost:3005` opens the app in the iOS Simulator.
- Reset the demo state: open `http://localhost:3005/?reset=1`.
- Check the whole flow: `node scripts/flow-check.mjs [outDir]` walks Home → program → hub → member → questionnaire → result → done → Care Center in a phone-sized browser and fails on the first broken step.
- Screenshot a screen: `node scripts/shot.mjs <url> <out.png> [width=375] [height=812]` (Playwright, full page, 2x). Compare it with the Figma `get_screenshot` of the node; the Figma frame has a 44px status bar on top that we do not render.

## Native iOS app

`ios/` is a Capacitor 8 Xcode project (Swift Package Manager, no CocoaPods) that shows the web app in a full-screen web view. App id `com.tyto.workshop`, name "Tyto". Config in `capacitor.config.ts`.

| Command | What it does |
| --- | --- |
| `npm run ios` | Bundled: builds the static export into `out/`, copies it into the app, installs and opens it on a simulator you pick. Runs with no dev server. |
| `npm run ios:live` | Live: the app loads `http://localhost:3005`, so code changes show up in the native app as you save. Needs `npm run dev`. |
| `npm run ios:build` | Static export + copy into `ios/` only, no launch. |
| `npm run ios:open` | Opens the project in Xcode. |

- Each `ios` / `ios:live` run rewrites `ios/App/App/capacitor.config.json`, so the last one you ran decides the mode. Rebuild after switching.
- `TYTO_STATIC=1` (set by `ios:build`) switches `next.config.ts` to `output: "export"` with `trailingSlash`, and turns `cacheComponents` and `partialPrefetching` off, because a static export cannot use them. Pages then unmount when you leave them. `npm run dev` and `npm run build` are unchanged.
- The manifest is the static file `app/manifest.webmanifest`, not `manifest.ts`: a generated manifest route cannot be exported while `cacheComponents` is on.
- `ios/App/App/SceneDelegate.swift` holds `StaticExportRouter`, which serves `/asthma/hub/` from `asthma/hub/index.html`. Capacitor's default router would send every page to the root `index.html`.
- The app keeps its own `localStorage`, separate from Safari's, and bundled and live mode each keep their own too. To reset the demo state in the app, delete it (`xcrun simctl uninstall booted com.tyto.workshop`) and run it again.
- Anything that needs a server at request time (Server Actions, `cookies()`, route handlers that read the request) breaks `npm run ios:build`. Keep screens client-side, as they are today.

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
- `cacheComponents` keeps the previous pages mounted but hidden, so a page's local React state survives going back to it, and DOM queries in tests must target visible elements. The bundled iOS app is built without it (see "Native iOS app").

## Design tokens (`app/globals.css`)

Font: Inter (`next/font`, `font-sans`), the font of the Figma file. Figma spacing is the default Tailwind scale.

| Kind | Classes | Figma |
| --- | --- | --- |
| Text color, fills | `tyto-black` `#4d4e56`, `tyto-black-hover`, `tyto-purple` `#6c45bf`, `tyto-purple-10/15/20/40/60`, `tyto-light-purple` `#ece9f5`, `tyto-white`, `tyto-off` `#f5f5fa`, `tyto-gray-2/3/4/5`, `tyto-green`, `tyto-error`, `tyto-orange/yellow/pink/magenta/teal` | variables of the same name |
| Tile fills | `tile-lilac`, `tile-sand`, `tile-sage` | plain fills of the health tool tiles |
| Radius | `rounded-tile` 8, `rounded-panel` 12, `rounded-card` 16, `rounded-pill` 100 | Radius/L = panel, Radius/XL = card |
| Shadow | `shadow-card`, `shadow-fab` | IOS/Card, Shadow |
| Type | `text-h1` 28/34 800, `text-h4` 16/21 800, `text-s1` 16/19 600, `text-b1` 16/21, `text-b2` 14/20, `text-button-l` 16/19 600, `text-button-s` 14/17 600, `text-cap` 12/1.2 | Mob - Heading, Subheading, Body, Buttons, Caption |
| Safe area | `pt-safe`, `pb-safe`, `px-safe`; `no-scrollbar` | ours |

Each type class sets size, line height, weight and tracking together.

## Shell and shared components (`components/`)

`app/layout.tsx` renders the phone column (white, `min-h-dvh`, `flex flex-col`, top and side safe-area padding). A screen is one `<div className="flex flex-1 flex-col bg-...">` inside it and pads the bottom safe area itself (`TabBar` already does). Figma lays 350px of content in the 375px frame: use `pl-3 pr-[13px]`.

| Component | Props | Notes |
| --- | --- | --- |
| `Asset` | `name`, `width`, `height`, `alt?`, `className?` | Draws `public/figma/<name>.svg` at its natural size. Use it for every Figma asset |
| `TopBar` | `deviceStatus: "connected" \| "disconnected"` | Menu, mail, device badge. Also exports `DeviceStatus` |
| `TabBar` | `active: "home" \| "care-center"` | Sticky, 108px, top 22px see-through: keep it inside the element that has the page background |
| `BackHeader` | `href?`, `onBack?`, `right?`, `label?` | 44px bar with the back arrow; without `href` it goes back in history |
| `PrimaryButton` | `children`, `href?`, `onClick?`, `type?`, `disabled?`, `className?` | Purple pill, 40px high. Full width up to 400px unless `className` sets a width |
| `Card` | `children`, `href?`, `className?` | White, 16px radius, shadow, 16/20 padding |
| `PreparationCard` | `title`, `description`, `illustration`, `children?`, `href?` | Card row with a 68x64 illustration and a ">" |
| `StepProgress` | `steps: boolean[]`, `size?: "card" \| "nav"` | `[true, false, false]` draws ✓ ··· 2 ··· 3. `nav` is the wider one in the onboarding top bar |
| `TextBlock` | `title`, `children?`, `size?: "h1" \| "h4"`, `tone?: "default" \| "muted"`, `align?` | Title + body, 12px apart, centered by default |
| `HealthToolCard` | `title`, `illustration`, `tone: "lilac" \| "sand" \| "sage"`, `href?`, `tilted?`, `className?` | Tinted "Add health tools" tile |
| `MemberAvatar` | `kind: "mother" \| "father" \| "girl" \| "boy"` | 56px portrait; `Member.avatar` holds the kind |
| `MemberPicker` | none | Care Center member row, writes `selectedMemberId` |
| `PrepareCarousel` | `title`, `children` | Home swipeable cards with dots |
| `illustrations.tsx` | none | `SelfCheckupIllustration`, `MergeProvidersIllustration`, `AcademyIllustration`, `SupportIllustration` |

## Asthma program screens

- `components/asthma/onboarding/`: `OnboardingHub` (cards are done, current or locked from `steps`), `HubCard*`, `ExamSheet`, `OnboardingNav`, `OnboardingFooter`, `FeatureList`, `MemberSelect`.
- `components/asthma/score/`: `AsthmaScoreCard` (ring, legend, status chip; `score: number | null`), `score-bands.ts` (the three result variants: 20 or more, 16 to 19, 15 or less), `ScoreSteps`, `ScoreFooter`, `Questionnaire`, `ScoreResult`.
- `lib/data/asthma-questions.ts`: the 11 demo questions and `scoreAnswers()`, which returns a whole score from 5 to 25.
- Flow: after step 1 (pick a member by tapping a row) steps 2 and 3 open in any order. The hub goes to `/asthma/done` when all three are done. `/asthma/score/result?score=NN` shows a variant directly.
- Step 3 opens a sheet instead of the lung exam, because the exam is not built. "Mark as done" completes the step.
- Kept exactly as drawn in Figma, even where it looks unfinished: the hub's top progress row is the same in all states, and the step 3 picture changes once the score step is done.

## Demo state and data

- `useDemoStore()` (client components only) returns `selectedMemberId`, `steps: { join, score, exam }`, `latestScore`, `hydrated`, and `selectMember(id)`, `setStep(step, done = true)`, `setLatestScore(score)`, `reset()`. `hydrated` is false until the saved state has been read.
- `lib/data/members.ts`: `members`, `eligibleMembers` (Veronica, John), `unavailableMembers` (Arik, Melisandra), `getMember(id)`, type `MemberId`.
- `lib/data/asthma-scores.ts`: `getScoreHistory(memberId)` returns 8 monthly `{ date, score }` entries (out of `ASTHMA_SCORE_MAX` = 25) for eligible members, an empty list for the others.
