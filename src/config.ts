/**
 * BIRTHDAY APP CONFIG
 * -------------------
 * Edit everything personal in this one file: names, notes, jokes,
 * roasts, memories, coupons, and wheel prizes.
 * No other files need to be touched.
 */

export const APP = {
  friendName: 'RITWICK',
  yourName: 'ADITYA',
  title: 'Happy Birthday, Alex!',
  /** Shown under the hero title on the Celebrate tab */
  tagline: 'Another trip around the sun, and you are still my favorite person to laugh with.',
};

/** Fun real-time life stats shown on the home screen. */
/** The birthday meme shown as a pop-out hero card. */
export const BIRTHDAY_PHOTO = {
  src: '/friend-photo.jpg',
  alt: 'Two smiling dogs celebrating a happy birthday',
  eyebrow: 'North Pole evidence file',
  title: 'Birthday energy: officially unleashed.',
  closedCaption: 'Tap the evidence file to make it pop.',
  openCaption: 'Exhibit A has been opened. The dogs approve.',
  popupTitle: 'Happy Birthday!',
  popupHint: 'North Pole evidence unlocked · Tap to close',
};

export const LIFE_STATS = {
  /** Her birthday as YYYY-MM-DD — drives the live counters */
  birthDate: '2002-01-01',
  /** Estimated cups of chai/coffee per day of her life */
  chaiPerDay: 2,
  labels: {
    days: 'Days Survived',
    chai: 'Cups of Chai / Coffee',
    authority: 'Badi Behen Authority Level',
  },
};

/** The locked "Top Secret North Pole File" on the Memories tab. */
export const SECRET_VAULT = {
  title: 'Top Secret North Pole File (Locked)',
  passcode: '1234',
  hint: 'Hint: 1-2-3-4… even the elves could guess it. Try her birth year for bonus style points.',
  letter: `CLASSIFIED — CLEARANCE LEVEL: BADI BEHEN

This file confirms what the North Pole has suspected all along:

1. Santa does not run Christmas. He delegates it to his big sister.
2. The naughty list is actually just a list of people who annoyed her.
3. Reindeer fly out of pure respect.

Reward for opening this file: one unlimited VIP letter of appreciation —
you are, and always will be, the official Santa ki Badi Behen.
Handle with cake.`,
};

/** The glowing VIP badge under the main heading. */
export const VIP_BADGE = 'Official Birthday of Aditya ,the dumbest person alive 🎅👑';

/** The heartfelt note revealed after blowing out the candles. */
export const BIRTHDAY_NOTE = `Dear Aditya,

Happiest of birthdays to you, Santa ki badi behen! I hope today feels like a giant hug wrapped in cake and confetti.

Thank you for being the kind of friend who shows up — for the adventures, the dumb jokes, and the late-night talks that fix everything. Santa may deliver once a year, but you deliver chaos and joy all twelve months.

Here is to another year of you being absolutely, unapologetically you.

Love,
Jamie`;

/** Popups shown when she tries to press the runaway "Reject Birthday" button. */
export const REJECT_TOASTS: string[] = [
  'Nice try, Santa ki badi behen — aging is mandatory!',
  'Error 404: Youth not found',
  "Too slow! Even Santa can't stop the clock!",
  'Request denied by the North Pole High Court',
  'Rejection failed. Birthday resistance is futile.',
  'Elves are laughing at you right now',
];

/** The dramatic fake system alert shown while the wish is "processing". */
export const NORTH_POLE_ALERT = {
  title: '⚠ NORTH POLE SYSTEM ALERT ⚠',
  lines: [
    'Scanning North Pole records...',
    'Warning: Santa ki badi behen level reached!',
    'Deploying emergency festive confetti...',
  ],
};

/** Cycled by the "Generate Honest Birthday Fact" button. */
export const ROASTS: string[] = [
  'Breaking News: Santa called — he wants his gift-giving title back, Santa ki badi behen!',
  "Why does Santa only work one night a year? Because Santa ki badi behen handles the rest of the year's drama.",
  'Age update: Officially senior enough to give Santa life advice.',
  'Warning: Approaching North Pole VIP status. Sleigh parking reserved for Santa ki badi behen.',
  'Statistically, you are now too old to understand new TikTok trends.',
  "You're not getting older, you're just increasing in collectible value (like an antique).",
  'Congrats on surviving another trip around the sun without adult supervision!',
];

export interface Memory {
  emoji: string;
  title: string;
  /** Shown on the back of the card after it flips */
  caption: string;
  date: string;
}

/** The flip-cards on the Memories tab. */
export const MEMORIES: Memory[] = [
  {
    emoji: '🍕',
    title: 'The Great Pizza Incident',
    caption:
      'Remember when we tried to split "the perfect" pizza and somehow invented the concept of topping anarchy? Never change.',
    date: 'Summer 2023',
  },
  {
    emoji: '🚗',
    title: 'Road Trip Radio',
    caption:
      'That one song played on repeat for 4 hours and we still are not sorry. The car karaoke era was unmatched.',
    date: 'March 2024',
  },
  {
    emoji: '🎮',
    title: '2 A.M. Game Marathon',
    caption:
      'The night we promised "one more level" and the sun came up instead. Zero regrets, mild dehydration.',
    date: 'August 2024',
  },
  {
    emoji: '😂',
    title: 'The Inside Joke',
    caption:
      'It is not even funny anymore. That is exactly why we still laugh at it every single time.',
    date: 'Always',
  },
  {
    emoji: '🎅👑',
    title: 'The Legend of Santa ki Badi Behen',
    caption:
      'The day the nickname was born, history was made, and Santa officially got a big sister to answer to. Neither of us remembers who started it — both of us refuse to stop. Long live the legend. 🎅👑',
    date: 'Since Forever',
  },
];

export interface Coupon {
  id: string;
  emoji: string;
  title: string;
  description: string;
  /** Tiny joke terms shown under each coupon */
  finePrint: string;
  /** Editable receipt code shown after this pass is redeemed */
  passCode: string;
  /** Phrase to send after redeeming this pass */
  claimPhrase: string;
}

/** Gift pass labels and serial numbers are kept here for easy editing. */
export const GIFT_PASS_SYSTEM = {
  title: 'Santa ki Badi Behen Gift Pass System',
  confirmTitle: 'Spend this birthday privilege?',
  confirmText: 'Are you sure you want to spend this Santa ki Badi Behen pass?',
  confirmButton: 'Confirm & Claim',
  receiptPrefix: '🎅 Santa ki Badi Behen just redeemed:',
  couponsLabel: 'Passes Redeemed',
  codes: {
    wishPass: 'SANTA-SIS-01',
    coffee: 'SANTA-SIS-02',
    movie: 'SANTA-SIS-03',
    dinner: 'SANTA-SIS-04',
  },
  claimPhrases: {
    wishPass: 'I AM ACCEPTING I AM SANTA KI BADI BEHEN',
    coffee: 'I AM SANTA KI BADI BEHEN AND I ACCEPT THIS COFFEE',
    movie: 'I AM SANTA KI BADI BEHEN AND I CHOOSE MOVIE NIGHT',
    dinner: 'I AM SANTA KI BADI BEHEN AND I ACCEPT THIS DINNER',
  },
};

/** The gift vouchers on the Coupons tab. Claimed state is saved on the device. */
export const COUPONS: Coupon[] = [
  {
    id: 'wish-pass',
    emoji: '🎅👑',
    title: 'Official "Santa ki Badi Behen" Wish Pass',
    description: 'Redeemable for 1 gift of your choice (no sleigh required).',
    finePrint: '*Must be redeemed before Santa finds out',
    passCode: GIFT_PASS_SYSTEM.codes.wishPass,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.wishPass,
  },
  {
    id: 'coffee',
    emoji: '☕',
    title: '1 Free Coffee Run',
    description: 'Redeem any time. Extra shot included, no judging your order.',
    finePrint: "*Valid only if you admit I'm the funnier friend",
    passCode: GIFT_PASS_SYSTEM.codes.coffee,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.coffee,
  },
  {
    id: 'movie',
    emoji: '🍿',
    title: 'Movie Night Pick',
    description: 'You choose the film. Even the bad one. Especially the bad one.',
    finePrint: '*Expires in 5 minutes unless you buy me snacks',
    passCode: GIFT_PASS_SYSTEM.codes.movie,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.movie,
  },
  {
    id: 'dinner',
    emoji: '🎂',
    title: 'Birthday Dinner on Me',
    description: 'Dessert included. Naturally. Obviously. Non-negotiable.',
    finePrint: '*Sleigh tolls and elf gratuities not included',
    passCode: GIFT_PASS_SYSTEM.codes.dinner,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.dinner,
  },
];

/** Extra joke terms shown at the bottom of the Coupons tab. */
export const COUPON_TERMS: string[] = [
  '*Coupons are legally binding in the North Pole only.',
  '*Santa acts as witness. Disputes go straight to the elves.',
  '*Unlimited redemptions for the birthday royalty, obviously.',
];

/** How claiming works — shown as a numbered rule card on the Coupons tab. */
export const COUPON_RULES: string[] = [
  'Scratch or tap a pass to reveal its perk, then press Redeem Pass when you are ready.',
  'Confirming the pass stamps it Redeemed and unlocks your personal Santa ki Badi Behen claim phrase.',
  'Send Aditya the phrase shown on your receipt so he knows exactly which birthday privilege you accepted.',
  'Each pass is one-use only, but the fine print still applies. Obviously.'
];

export interface WheelPrize {
  label: string;
  emoji: string;
  /** Color for the wheel segment */
  color: string;
}

/** The 6 wedges on the Spin the Vibe wheel. */
export const WHEEL_PRIZES: WheelPrize[] = [
  {
    label: 'Send a voice note explaining Santa\'s HR complaint',
    emoji: '🎙️',
    color: '#f97316',
  },
  {
    label: 'Let the birthday friend choose your profile picture for 10 minutes',
    emoji: '🖼️',
    color: '#facc15',
  },
  {
    label: 'Order dessert and review it like a dramatic food critic',
    emoji: '🍰',
    color: '#22c55e',
  },
  {
    label: 'Tell your most embarrassing story in movie-trailer voice',
    emoji: '🎬',
    color: '#f472b6',
  },
  {
    label: 'Give Santa ki badi behen a 30-second acceptance speech',
    emoji: '🏆',
    color: '#38bdf8',
  },
  {
    label: 'Wildcard: obey one harmless North Pole command',
    emoji: '🃏',
    color: '#a78bfa',
  },
];
