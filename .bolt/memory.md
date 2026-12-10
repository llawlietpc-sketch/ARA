# Project memory

## Product intent & audience

- Personal digital birthday gift app: a fun, interactive, mobile-first PWA from the user to a friend (placeholders "Alex"/"Jamie" in `src/config.ts`; user has since personalized names — keep their config edits intact).
- Fully offline/in-browser, no APIs or login; installable PWA (manifest + icon, iPhone & Android).
- Comedy-driven around the "Santa ki badi behen" inside joke; humor is a core product requirement.
- Zero continuous background work; must run fast and lag-free on phones.
- User holds a high visual bar — wants polish and louder, theatrical troll moments.

## Brand personality & voice

- Playful, warm, celebratory — plus affectionate roast-style North Pole humor (mock system alerts, fake "official" titles, VIP/parody documents with fine print like "Verified · North Pole Registry").

## Visual design & UX direction

- **High-contrast palette (user-requested upgrade):** deep obsidian base `#09090B`; elevated cards `#18181B` with crisp 1px borders `#27272A`; pure white `#FAFAFA` primary text, silver `#D4D4D8` secondary; crimson-coral `#F43F5E` for primary action buttons; warm gold `#FBBF24` for VIP badges/highlights. Generous card padding, clear hierarchy. Fredoka + Nunito fonts, mobile-first, safe-area aware.
- Bottom nav is sticky frosted-glass with a gold pill behind the active tab; 4 tabs: Celebrate, Memories, Coupons, Spin the Vibe.
- **Performance policy:** no continuous/looping animations; static painted sky, static candle flames, static badge glow; motion via CSS transitions and one-shot CSS keyframes only, no animation libraries. All animation fires on interaction only.
- Confetti bursts capped ≤1.5s, ≤80 particles; respects `prefers-reduced-motion`.
- Celebrate tab: VIP badge, gold "It's your day" pill + gradient headline; **Live Life-Stats Counter** — 3-column stat bar (Days Survived, Cups of Chai/Coffee, Badi Behen Authority Level 99.9%) computed from `LIFE_STATS.birthDate`; "Reject Birthday / Stay Same Age" runaway button (dodges on hover + tap) triggering full "ERROR 404 — North Pole Firewall" alert (red flash, shaking red card, 🚫🎂🚫, buzzer sound, toast, elves footer, red confetti); fake "North Pole System Alert" loading bar (~2s) before candle blow-out with whoosh sound; "Generate Honest Birthday Fact" roast generator (7 roasts, slot-machine roll).
- Memories tab: 5 flip-cards incl. "The Legend of Santa ki badi behen"; plus **Secret Vault** — locked "Top Secret North Pole File" card, 4-digit passcode (default 1234, configurable via `SECRET_VAULT.passcode`), playful hint button, shake + buzzer on wrong code, reveals classified VIP letter.
- Coupons tab: per-coupon joke T&C + shared footer; first coupon ("Wish Pass") is now a **canvas scratch-card** — touch-enabled metallic gold foil, auto-clears/claims at ~45% scratched, win chime.
- Sounds: WebAudio-synthesized (no files, offline-safe) via a shared helper — soft double-blip on taps, filtered whoosh on candle blow, harsh two-tone buzzer on error alert, ascending chime on reveals (wheel prize, vault unlock, scratch win).

## Decisions, constraints & rationale

- All comedy content centralized in `src/config.ts` as easy-to-edit arrays (`REJECT_TOASTS`, etc.) — user explicitly requested; never overwrite their personalized edits.
- canvas-confetti is the only added dependency (shared capped helper); sounds use WebAudio API directly, no packages or audio files.
- New config blocks: `LIFE_STATS` (with `birthDate` user should set) and `SECRET_VAULT` (passcode).
- Runaway button supports both hover (desktop) and tap (mobile).
- Scratch-card uses canvas with touch support; threshold-based auto-reveal.
- User prefers prominent, dramatic troll interactions over subtle jokes.
- Build compiles cleanly; no external services.

## Open questions & assumptions

- User should set real birth date (`LIFE_STATS.birthDate`) for accurate stat counters; vault passcode default 1234 may need changing.
- Sound effects are synthesized placeholders — volume/character not yet user-validated.
- Scratch-card threshold (~45%) and vault reveal content (VIP letter placeholder) may want customization.
- User hasn't confirmed the contrast overhaul, new features, and sounds meet expectations; iteration likely.