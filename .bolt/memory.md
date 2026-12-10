# Project memory

## Product intent & audience

- Personal digital birthday gift app: fun, interactive, mobile-first PWA from the user to a friend (placeholders "Alex"/"Jamie" in `src/config.ts`; user has since personalized names — keep their config edits intact).
- Fully offline/in-browser, no APIs or login; installable PWA (manifest + icon, iPhone & Android).
- Comedy-driven around the "Santa ki badi behen" inside joke; humor is a core product requirement.
- Zero continuous background work; must run fast and lag-free on phones.
- User holds a high visual bar — wants polish and louder, theatrical troll moments.
- Gift workflow is real-world aware: coupons map to physical redemption between user and friend (e.g. texting a coupon number to claim).

## Brand personality & voice

- Playful, warm, celebratory — plus affectionate roast-style North Pole humor (mock system alerts, fake "official" titles, VIP/parody documents, fine print like "Verified · North Pole Registry").
- Dare framing leans theatrical/menacing-playful: "No escaping. No excuses. The wheel decides your fate."

## Visual design & UX direction

- **High-contrast palette:** deep obsidian base `#09090B`; elevated cards `#18181B` with 1px borders `#27272A`; white `#FAFAFA` primary text, silver `#D4D4D8` secondary; crimson-coral `#F43F5E` primary actions; warm gold `#FBBF24` badges/highlights. Fredoka + Nunito, mobile-first, safe-area aware.
- Bottom nav: sticky frosted-glass, gold pill on active tab; 4 tabs: Celebrate, Memories, Coupons, Dare Time (formerly "Spin the Vibe").
- **Performance policy:** no continuous/looping animations; motion via CSS transitions and one-shot keyframes only, no animation libraries; all motion fires on interaction only. Confetti ≤1.5s, ≤80 particles; respects `prefers-reduced-motion`.
- Celebrate tab: VIP badge, gold "It's your day" pill + gradient headline; Live Life-Stats Counter (3-column: Days Survived, Cups of Chai/Coffee, Badi Behen Authority Level 99.9%) from `LIFE_STATS.birthDate`; runaway "Reject Birthday" button → full "ERROR 404 — North Pole Firewall" alert (red flash, shaking card, buzzer, toast, red confetti); fake "North Pole System Alert" loading bar (~2s) before candle blow-out; "Honest Birthday Fact" roast generator (7 roasts, slot-machine roll).
- Memories tab: 5 flip-cards incl. "The Legend of Santa ki badi behen"; Secret Vault — locked "Top Secret" card, 4-digit passcode (`SECRET_VAULT.passcode`, default 1234), hint button, shake + buzzer on wrong code, reveals classified VIP letter.
- Coupons tab: gold **#-numbered badges** (#01 scratch-card Wish Pass, #02–#04 rest) with numbers in coupon titles; per-coupon joke T&C; gold "How to Claim" rules card; scratch-card is canvas-based, touch-enabled gold foil, auto-clears at ~45% scratched with win chime.
- Dare Time tab: red "DARE TIME" label, "Spin the Dare Wheel 🔥" heading, result card says "Your dare", idle prompt "Tap the wheel to accept your dare."
- Sounds: WebAudio-synthesized shared helper — double-blip taps, whoosh on candle, buzzer on error, ascending chime on reveals.

## Decisions, constraints & rationale

- All comedy content centralized in `src/config.ts` (`REJECT_TOASTS`, `COUPON_RULES`, `LIFE_STATS`, `SECRET_VAULT`) — user edits these personally; never overwrite their customizations.
- canvas-confetti is the only added dependency; sounds via WebAudio directly, no packages/audio files.
- Coupon numbering exists so the friend can verbally/text a coupon number for real-world redemption; one-time use, "Claimed" stamp, non-expiring.
- Runaway button supports hover (desktop) and tap (mobile).
- User prefers prominent, dramatic troll interactions over subtle jokes.
- Build compiles cleanly; no external services.

## Open questions & assumptions

- User should set real birth date (`LIFE_STATS.birthDate`); vault passcode default 1234 may need changing.
- Dare wheel content vs. "dare" theme — whether existing spin prizes were reworded to dares or need more user-provided dare items.
- Sound volume/character not yet user-validated; scratch threshold (~45%) and vault letter content may want customization.
- Whether coupon "Claimed" state should persist (localStorage) or reset each visit — current behavior unconfirmed.