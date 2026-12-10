# Project memory

## Product intent & audience

- Personal digital birthday gift app: fun, interactive, mobile-first PWA from the user to a friend (names/birth date in `src/config.ts` — never overwrite user's config edits).
- Fully offline/in-browser, no APIs or login; installable PWA.
- Comedy-driven around the "Santa ki badi behen" inside joke; humor is a core product requirement.
- Zero continuous background work; must run fast and lag-free on phones.
- Gift workflow is real-world aware: coupons map to physical redemption (friend texts a coupon number to claim).
- User recently asked to tone down the Reject Birthday prank and make dares funnier — anoints troll moments that stay fun, not annoying.

## Brand personality & voice

- Playful, warm, celebratory with affectionate roast-style North Pole humor (mock system alerts, "official" parody titles, VIP documents, "Verified · North Pole Registry" fine print).
- Dare voice: funny and specific over generic; dares reference North Pole lore (HR complaints, acceptance speeches, dramatic reviews).

## Visual design & UX direction

- **Palette:** obsidian base `#09090B`; cards `#18181B` with 1px `#27272A` borders; `#FAFAFA` primary / `#D4D4D8` secondary text; crimson-coral `#F43F5E` primary actions; warm gold `#FBBF24` badges. Fredoka + Nunito, mobile-first, safe-area aware.
- Bottom nav: sticky frosted glass, gold pill active tab; 4 tabs: Celebrate, Memories, Coupons, Dare Time.
- **Performance:** interaction-triggered one-shot motion only, CSS transitions/keyframes, no animation libs; confetti ≤1.5s, ≤80 particles; respects `prefers-reduced-motion`.
- Celebrate tab: VIP badge, gold "It's your day" pill + gradient headline; Live Life-Stats (Days Survived, Cups of Chai, Badi Behen Authority 99.9%); **dog birthday meme as tilted "North Pole evidence file" card** — gold frame, overlay caption, tap-to-open pop-out with reveal sound (image from user's share.google link, stored locally; captions/dare text editable in config).
- Reject Birthday prank (calmed per user request): **tap-only, no hover chase, no random repositioning/jumping**; one deliberate ERROR 404 "North Pole Firewall" alert per tap (red flash, card shake, buzzer, toast, red confetti).
- Memories tab: 5 flip-cards incl. "The Legend of Santa ki badi behen"; Secret Vault — locked "Top Secret" card, 4-digit passcode, shake+buzzer on wrong code, reveals classified VIP letter.
- Coupons tab: gold #-numbered badges with numbers in titles; per-coupon joke T&C; gold "How to Claim" card; canvas scratch-card with gold foil, auto-clears ~45%, win chime.
- Dare Time tab: red "DARE TIME" label, "Spin the Dare Wheel 🔥"; wheel now uses specific comedic dares (Santa's HR complaint, temp profile-pic change, dramatic dessert reviews, movie-trailer confessional, "Santa ki badi behen" acceptance speech).
- Sounds: WebAudio-synthesized shared helper (blips, whoosh, buzzer, chimes); no audio files/packages.

## Decisions, constraints & rationale

- All comedy content centralized in `src/config.ts` (`REJECT_TOASTS`, `COUPON_RULES`, `LIFE_STATS`, `SECRET_VAULT`, photo captions, dare list) — user edits personally.
- Only extra dependency: canvas-confetti; sounds via WebAudio; icon/logos via lucide-react.
- Coupon numbering supports real-world redemption; one-time use, "Claimed" stamp, non-expiring.
- Prank tone calibration: user found the runaway reject button annoying — favor deliberate, tap-triggered trolls; avoid hover-chase and unprompted screen movement.
- Build compiles cleanly; no external services.

## Open questions & assumptions

- `LIFE_STATS.birthDate` should be set to the real date; vault passcode default 1234 may need changing.
- Dares were rewritten to be funnier — user hasn't yet confirmed the new set lands well.
- Meme image hosted from a share.google link was added as a local asset — confirm it loads correctly in the built PWA.
- Sound volume/character, scratch threshold (~45%), and vault letter content not yet user-validated.
- Whether coupon "Claimed" state should persist (localStorage) — unconfirmed.