# Project memory

## Product intent & audience

- Personal digital birthday gift app: fun, interactive, mobile-first PWA from the user to a friend (names/birth date in `src/config.ts` — never overwrite user's config edits).
- Fully offline/in-browser, no APIs or login; installable PWA.
- Comedy-driven around the "Santa ki badi behen" inside joke; humor is a core product requirement.
- Zero continuous background work; must run fast and lag-free on phones.
- Gift workflow is real-world aware: coupons map to physical redemption (friend texts a coupon number to claim).
- Pranks stay fun, not annoying — user prefers deliberate, tap-triggered trolls.

## Brand personality & voice

- Playful, warm, celebratory with affectionate roast-style North Pole humor (mock system alerts, "official" parody titles, VIP documents, "Verified · North Pole Registry" fine print).
- Dare voice: funny and specific over generic; dares reference North Pole lore (HR complaints, acceptance speeches, dramatic reviews).

## Visual design & UX direction

- **Palette:** obsidian base `#09090B`; cards `#18181B` with 1px `#27272A` borders; `#FAFAFA` primary / `#D4D4D8` secondary text; crimson-coral `#F43F5E` primary actions; warm gold `#FBBF24` badges. Fredoka + Nunito, mobile-first, safe-area aware.
- Bottom nav: sticky frosted glass, gold pill active tab; 4 tabs: Celebrate, Memories, Coupons, Dare Time.
- **Performance:** interaction-triggered one-shot motion only, CSS transitions/keyframes, no animation libs; confetti ≤1.5s, ≤80 particles; respects `prefers-reduced-motion`.
- Celebrate tab: VIP badge, gold "It's your day" pill + gradient headline; Live Life-Stats (Days Survived, Cups of Chai, Badi Behen Authority 99.9%); **dog birthday meme as tilted "North Pole evidence file" card** — gold frame, overlay caption, tap-to-open pop-out with reveal sound (local asset; captions/dare text editable in config).
- **Photo reveal (new):** tap triggers a visible **3–2-1 countdown** with a soft tick sound per number, gold pop animation, reveal chime on open; card shows loading state during countdown and opened state after. User loves "birthday moving" effects — animated reveals are a hit.
- Reject Birthday prank (calmed): tap-only, no hover chase or repositioning; one ERROR 404 "North Pole Firewall" alert per tap (red flash, shake, buzzer, toast, red confetti).
- Memories tab: 5 flip-cards incl. "The Legend of Santa ki badi behen"; Secret Vault — locked "Top Secret" card, 4-digit passcode, shake+buzzer on wrong code, reveals classified VIP letter.
- **Coupons tab (enhanced):** gold #-numbered badges, joke T&C, "How to Claim" card, canvas scratch-card (gold foil, auto-clears ~45%, win chime). New: clearer Claim/Used states with per-coupon status, ready-to-send cue ("Say: Redeem #02"), progress meter of claimed privileges.
- Dare Time tab: red "DARE TIME" label, "Spin the Dare Wheel 🔥"; wheel uses specific comedic dares (Santa's HR complaint, profile-pic change, dessert reviews, confessional, acceptance speech).
- Sounds: WebAudio-synthesized shared helper (blips, ticks, whoosh, buzzer, chimes); no audio files/packages.

## Decisions, constraints & rationale

- All comedy content centralized in `src/config.ts` — user edits personally.
- Only extra dependency: canvas-confetti; sounds via WebAudio; icons via lucide-react.
- Coupon numbering supports real-world redemption; one-time use, non-expiring; used-state saving kept intact through the enhancement.
- Prank tone: favor deliberate, tap-triggered trolls; avoid hover-chase and unprompted movement.
- User responds positively to animated reveals/countdowns — lean into celebratory one-shot motion for reveals.

## Open questions & assumptions

- `LIFE_STATS.birthDate` should be set to the real date; vault passcode default 1234 may need changing.
- New countdown + coupon enhancements not yet user-validated.
- Meme image as a local asset — confirm it loads correctly in the built PWA.
- Sound volume/character, scratch threshold (~45%), and vault letter content not yet user-validated.
- Whether coupon "Claimed" state should persist (localStorage) — unconfirmed.