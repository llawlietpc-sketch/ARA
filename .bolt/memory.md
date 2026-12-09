# Project memory

## Product intent & audience

- Personal digital birthday gift app: a fun, interactive, mobile-first PWA from the user to a friend (placeholders "Alex" (friend) and "Jamie" (sender) in `src/config.ts`).
- Fully offline/in-browser, no APIs or login walls; installable to phone home screen (manifest + icon, iPhone & Android).
- Comedy-driven around the friend's inside joke: she's called "Santa ki badi behen" (Santa's older sister). Humor is a core product requirement, not garnish.
- User explicitly prioritizes mobile performance: zero continuous background work, fast and lag-free on phones.
- User holds a high visual bar — gave feedback that the interface felt disappointing; wants polish and louder, more theatrical troll moments.

## Brand personality & voice

- Playful, warm, celebratory, heartfelt — plus affectionate roast-style humor centered on the Santa inside joke (North Pole references, mock system alerts, fake "official" titles).
- VIP/official-document parody framing (badges, certificates, terms & conditions, system alerts). "Official parody" artifacts should feel like real documents: sublines like "Verified · North Pole Registry", footer fine print.

## Visual design & UX direction

- Dark mode: midnight purple base with electric gold and warm coral accents; Fredoka + Nunito fonts; mobile-first, safe-area aware.
- Bottom nav, 4 tabs: Celebrate, Memories, Coupons, Spin the Vibe.
- **Performance-driven animation policy (user-requested):** no continuous/looping animations — static painted sky (gradient + ~15 fixed stars) instead of starfield canvas; static candle flames that fade on blow; static badge glow. All motion via simple CSS transitions and one-shot CSS keyframes; no heavy animation libraries.
- Confetti bursts capped: single short blasts ≤1.5s, ≤80 particles (welcome 60, candle blow 80, coupons 60, roasts 45, wheel 80); respects `prefers-reduced-motion`.
- Zero work when idle — animations fire only on user interaction.
- **Interface polish pass (per user feedback):** richer hero with gold "It's your day" pill and two-line gradient headline; VIP badge styled as certificate card; matching gold eyebrow labels + large confident headers across Memories, Coupons, Spin tabs for one cohesive designed system.
- **Reject Birthday troll escalation (user-requested):** button styled dashed red with 🚫 emoji and menacing red glow; on hover/tap dodge it triggers a full "ERROR 404 — North Pole Firewall" alert — red screen flash, shaking red alert card with 🚫🎂🚫 emojis, bold toast text, footer line ("Birthday denial rejected by the elves"), plus a small red confetti burst.
- Celebrate tab: VIP badge; "Reject Birthday / Stay Same Age" runaway button (dodges on hover + tap, rotating toast jokes via the 404 alert); fake "North Pole System Alert" loading bar (~2s) before candle blow-out; "Generate Honest Birthday Fact" roast generator with slot-machine roll (7 roasts).
- Coupons: first coupon is the "Official 'Santa ki Badi Behen' Wish Pass"; per-coupon joke T&C plus shared T&C footer.
- Memories: 5 flip-cards, including "The Legend of Santa ki Badi Behen" (🎅👑).

## Decisions, constraints & rationale

- All comedy content (badge text, dodge toasts, alert lines, roasts, coupon titles + fine print, memory captions) centralized in `src/config.ts` as easy-to-edit arrays — user explicitly requested this. Dodge toasts live under `REJECT_TOASTS`.
- canvas-confetti is the only added dependency; no other new packages.
- Shared capped confetti helper used across all tabs to enforce the burst limits consistently.
- Runaway button works for both hover (desktop) and tap (mobile).
- User prefers prominent, dramatic troll interactions (alerts, red error styling, emojis) over subtle jokes — lean theatrical for gag moments.
- Build compiles cleanly; no external services.

## Open questions & assumptions

- Placeholders still need real names, note text, dates; user should review/replace all joke text in `src/config.ts`.
- Assumes single-recipient use; no sharing/multi-user features requested.
- Exact placement of roast generator (Celebrate tab) was an implementation choice; user hasn't confirmed.
- User hasn't yet confirmed the polish pass and 404-alert troll meet their expectations; may want further iteration on visual direction.