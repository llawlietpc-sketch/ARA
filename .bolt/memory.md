# Project memory

## Product intent & audience

- Personal digital birthday gift app: fun, interactive, mobile-first PWA from the user to a friend — built for the friend to receive via link/share.
- Fully offline/in-browser, no APIs or login; installable PWA.
- Comedy-driven around the "Santa ki badi behen" inside joke; humor is a core product requirement.
- Zero continuous background work; must run fast and lag-free on phones.
- Gift workflow is real-world aware: friend claims coupons and copies a receipt to send via WhatsApp/chat.
- Pranks stay fun, not annoying — user prefers deliberate, tap-triggered trolls.

## Brand personality & voice

- Playful, warm, celebratory with affectionate roast-style North Pole humor (mock system alerts, "official" parody titles, VIP documents, "Verified · North Pole Registry" fine print).
- Dare voice: funny and specific over generic; dares reference North Pole lore (HR complaints, acceptance speeches, dramatic reviews).

## Visual design & UX direction

- **Palette:** obsidian base `#09090B`; cards `#18181B` with 1px `#27272A` borders; `#FAFAFA` primary / `#D4D4D8` secondary text; crimson-coral `#F43F5E` primary actions; warm gold `#FBBF24` badges. Fredoka + Nunito, mobile-first, safe-area aware.
- Bottom nav: sticky frosted glass, gold pill active tab; 4 tabs: Celebrate, Memories, Coupons, Dare Time.
- **Performance:** interaction-triggered one-shot motion only, CSS transitions/keyframes, no animation libs; confetti ≤1.5s, ≤80 particles; respects `prefers-reduced-motion`. Zero lag on mobile is a hard requirement.
- Celebrate tab: VIP badge, gold "It's your day" pill + gradient headline; Live Life-Stats; dog birthday meme as tilted "North Pole evidence file" card with tap-to-open pop-out.
- Photo reveal: 3–2-1 countdown with tick sounds, gold pop animation, then full synthesized Happy Birthday melody with reveal chime; user loves animated, musical reveals.
- Reject Birthday prank (calmed): tap-only; one ERROR 404 "North Pole Firewall" alert per tap.
- Memories tab: 5 flip-cards incl. "The Legend of Santa ki badi behen"; Secret Vault — locked "Top Secret" card, 4-digit passcode, reveals classified VIP letter.
- **Coupons tab = "Santa ki Badi Behen Gift Pass System" (4 coupons):**
  - Gold scratch/tap foil reveal + status badges ("Scratch to Reveal" / "Unclaimed" / "Redeemed"); scratch plays metallic sound.
  - Redeem requires "Confirm & Claim" modal; confirming plays cash-register "ka-ching".
  - First redemption shows claim phrase `I AM ACCEPTING I AM SANTA KI BADI BEHEN`; per-coupon editable claim phrases.
  - Redeemed passes: "CLAIMED" seal, serial codes (e.g. "SANTA-SIS-01"), "Copy Claim Receipt" copying WhatsApp-ready message; dates removed from receipts.
  - Top: progress bar + "Passes Redeemed: X / 4" and filter pills (All 4 / Available / Claimed). Subtle "Reset Demo (For Testing)" at bottom.
  - Uniform pass-card component across all 4.
- Dare Time tab: red "DARE TIME" label, spin wheel with specific comedic dares.
- Sounds: WebAudio-synthesized shared helper (blips, ticks, whoosh, buzzer, chimes, scratch, cash-register); no audio files/packages.

## Decisions, constraints & rationale

- **All personalizable content centralized in `src/birthdayConfig.ts`** (renamed from `src/config.ts`; old filename no longer referenced). Comment-labeled sections for a new friend: friend/sender names, birthday tagline & photo captions, life stats & birth date, vault passcode & letter, VIP badge & birthday message, Reject Birthday alerts, roasts/jokes, memory cards, coupon titles/fine print/serial codes/claim phrases/instructions, dare wheel challenges. Existing values were preserved; app typechecks/builds.
- Never overwrite the user's edits to the config file.
- Only extra dependency: canvas-confetti; sounds via WebAudio; icons via lucide-react.
- Claimed pass state persists in localStorage (survives refresh/reopen); test claims cleared by bumping saved-state storage version.
- Coupon numbering supports real-world redemption; one-time use, non-expiring.
- Prank tone: deliberate, tap-triggered trolls; avoid hover-chase and unprompted movement.
- User values preserving all existing jokes/text, layout, and high-contrast colors during upgrades — treat existing copy as immutable unless asked.
- User tests flows via the demo-reset button and expects test state cleaned up on request.

## Open questions & assumptions

- `birthDate` in `birthdayConfig.ts` should be the real date; vault passcode may need changing.
- Meme image as local asset — confirm it loads in the built PWA.
- Not yet user-validated: synthesized Happy Birthday melody quality, scratch/cash-register sound character and volume, vault letter content, confirmation modal copy, receipt message format, filter/reset UX.
- Confirm reset button is discoverable enough for user but subtle enough the friend won't tap it.