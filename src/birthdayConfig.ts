/**
 * BIRTHDAY CONFIG — EDIT THIS FILE FOR A NEW FRIEND
 * -------------------------------------------------
 * This is the only file you need to personalize. The app imports every
 * name, message, joke, memory, coupon, pass code, and dare from here.
 *
 * Editing guide:
 * 1. APP: change the friend's name, your name, and the home-page tagline.
 * 2. BIRTHDAY_PHOTO: change the local image path and photo captions.
 * 3. LIFE_STATS: set the friend's birth date and daily chai estimate.
 * 4. SECRET_VAULT: set the four-digit passcode and hidden letter.
 * 5. VIP_BADGE / BIRTHDAY_NOTE: personalize the badge and birthday letter.
 * 6. REJECT_TOASTS / NORTH_POLE_ALERT / ROASTS: edit the comedy copy.
 * 7. MEMORIES: replace the flip-card stories and dates.
 * 8. GIFT_PASS_SYSTEM / COUPONS: edit pass labels, serial codes, phrases,
 *    descriptions, and fine print.
 * 9. WHEEL_PRIZES: replace the six Dare Time challenges.
 */

/** 1. Personal identity and the home-page introduction. */
export const APP = {
  friendName: 'RITWICK',
  yourName: 'ADITYA',
  title: 'Happy Birthday, Alex!',
  /** Shown under the hero title on the Celebrate tab */
  tagline: 'This app isnt perfect, but I hope you enjoy ittt! 🎉.OPTIONAL-IF YOU LIKED IT TOO MUCH YOU CAN APPRECIATE THIS WORK BY SAYING THANK YOU AND GIFTING something SMALL LIKE TEAMGROUP 384GB T-Create Master DDR5 6400MHz ECC RDIMM kit (A CHEAP RAM , ONLY COST 22LAKHS).IK I AM ASKING FOR way TOO LITTLE😇 .',
};

/** 2. Birthday photo source and all photo reveal captions. */
export const BIRTHDAY_PHOTO = {
  src: '/friend-photo.jpg',
  alt: 'Two smiling dogs celebrating a happy birthday',
  eyebrow: 'North Pole evidence file',
  title: '"Birthday energy: SORRYYY, NO BUDGET FOR MUSIC! 🔇😭 (Just hum Happy Birthday yourself 🎶🎤)"',
  closedCaption: 'Tap the evidence file to make it pop.',
  openCaption: 'Exhibit A has been opened. The dogs approve.',
  popupTitle: 'Happy Birthday!',
  popupHint: 'North Pole evidence unlocked · Tap to close',
};

/** 3. Life stats settings. Set birthDate to the friend's real birthday. */
export const LIFE_STATS = {
  /** Her birthday as YYYY-MM-DD — drives the live counters */
  birthDate: '2012-12-19',
  /** Estimated cups of chai/coffee per day of her life */
  chaiPerDay: 24,
  labels: {
    days: 'Days Survived BY YOU',
    chai: 'Hour wasted by you',
    authority: 'Authority Level',
  },
};

/** 4. Secret Vault passcode, hint, and hidden letter. */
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

/** 5a. VIP badge text under the main heading. */
export const VIP_BADGE = 'Official Birthday of Aditya ,the dumbest person alive 🎅👑';

/** 5b. Heartfelt birthday letter revealed after the candle wish. */
export const BIRTHDAY_NOTE = `Dear Aditya,

"Happiest of birthdays to you, Santa ki badi behen! 🎉 its pretty hilarious that today is your birthday as well as funeral(all the best for ptm), may god bless you with MANY gifts to unwrap🎁 and plenty of cake to eat🎂(i dont have any budget for gift or cake , may your parent parcase themm in my behalf) Have the best day ever… and plzzz thoda sa cake yaha bhi bhijwa dena!! 🍰".

"A gentle reminder: apne funeral mein zaroor bulana! 💀🙏 Aur menu mein chowmein, manchurian aur pizza bhi add kar dena 🍜🍕 — plus ek DJ bhi gaano ke liye! 🎶💃"

At last thank you , its been always funn to talk to you , hopes a good future ahead with lotss of achievements(i still wanted to know the startup ideayou had thought , so i could steal them , jkk)IK i am wishing one or may be 2 day early .
`;

/** 6a. Red Reject Birthday alert messages. */
export const REJECT_TOASTS: string[] = [
  'Nice try, Santa ki badi behen — aging is mandatory!',
  'Error 404: Youth not found',
  "Too slow! Even Santa can't stop the clock!",
  'Request denied by the North Pole High Court',
  'Even a ₹22 Lakh RAM kit can NOt undo another year on Earth 💸🎂"',
  'Aww, you really thought that would work? 💀',
];

/** 6b. Fake North Pole loading alert copy. */
export const NORTH_POLE_ALERT = {
  title: '⚠ NORTH POLE SYSTEM ALERT ⚠',
  lines: [
    'Scanning North Pole records...',
    'Warning: Santa ki badi behen level reached!',
    'Deploying emergency festive confetti...',
  ],
};

/** 6c. FACTS ABOUT YOUUU (BTW THE SANTA JOKES ARE MADE BY AI,SO PLZZ DON T BEAT ME FOR THEM ). */
export const ROASTS: string[] = [
  'Light travels faster than sound, which is why you seemed bright until you spoke.!',
  " Congraculations you won a lifetime supply of pizza; they sent you one pizza and a shotgun.",
  'Age update: Officially senior enough to give Santa life advice(hi , i am gemini , i had created this joke and responsible for it.me-uufff gemini your severs are gonna burn by someone soon...).',
  '"Santa budha ho gaya hai, par uski Sanki badi behan aaj bhi bachon jaise harakate karti hai! by CHAT GPT.',
  'Statistically, you are now too old to understand new TikTok trends.',
  "DECEMBER HAS 31 DAYS (Gemini and ChatGPT ran out of jokes, so I wrote a unique, unhinged, overdramatic, budget-friendly, slightly unbothered, and historically ancient fact for you.",
  'A cowboy rode into town on Friday, stayed three days, and left on Friday. How? His horse was named Friday.',
];

export interface Memory {
  emoji: string;
  title: string;
  /** Shown on the back of the card after it flips */
  caption: string;
  date: string;
}

/** 7. Memories and inside jokes for the flip-card deck. */
export const MEMORIES: Memory[] = [
  {
    emoji: '💀',
    title: 'DO YOU REMEMBER THIS',
    caption:
      'Remember when you beat me for seriously no reson , like i got beaten for merely  my existence , i atlest need extra chocolate for compensation.Gentle remender 25th december is chrismas',
    date: 'i dont remember',
  },
  {
    emoji: '💸',
    title: '50 rupee tragity',
    caption:
      'During tribal masks activity in maths period , idk why i asked for money to share my design and its more funny that someone (probably dumb , spoiled and lack of finance -written by chat gpt) got ready to give 50 rupees like guys see its your parents hardwork money , dont waste it',
    date: '25 december 2026',
  },
{
    emoji: '🙌 💯',
    title: 'Masterpiece created by you',
    caption:
      'I wanted to say thank you for your wonderful poster that you gave me in my birthday , i really loved ittt.In the Celebrate section, Hours Wasted shows 122,664 hours—basically every hour you have  lived except the 30 minutes you spent on the poster. In simple language, your whole life is a waste except those 30 minutes... jkkk! 😭 You are actually doing great, dont let this fake calculator bully you',
    date: '9 december 2026',
  },
  {
    emoji: '🙏',
    title: 'sorry',
    caption:
      'Sorry, no more budget for adding memories. I am officially out of brain cells and too lazy to write anything else!  Also, sorry on behalf of ChatGPT and Gemini who wrote all the roasts and Santa stuff—feel free to burn their servers if you want! 🔥(i could give you petrol and lighter for free)',
    date: 'Always',
  },
  {
    emoji: '🎅👑',
    title: 'The Legend of Santa ki Badi Behen',
    caption:
      'The day the nickname was born, history was made, and Santa officially got a big sister to answer to.ESpecial thanks to your partner, like this app whole theme is santa 🎅👑',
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

/** 8a. Gift pass headings, serial codes, and claim phrases. */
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
    coffee: 'I AM SANTA KI BADI BEHEN AND I ACCEPT THE PEN',
    movie: 'I AM SANTA KI BADI BEHEN AND I ACCEPT TO GIVE DARE',
    dinner: 'I AM SANTA KI BADI BEHEN AND I CHOOSE DOUBT CLEARING LECTURE  ',
  },
};

/** 8b. Four gift pass perks and their humorous fine print. */
export const COUPONS: Coupon[] = [
  {
    id: 'Argument Surrender',
    emoji: '🏳️',
    title: 'Instant Argument Surrender',
    description: 'Play this during any fight or debate. Even if I am 100% right, I will say "sorry, my bad" and drop the whole thing immediately..',
    passCode: GIFT_PASS_SYSTEM.codes.wishPass,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.wishPass,
  },
  {
    id: 'Pen Loan ',
    emoji: '🖋️',
    title: 'Emergency Pen Loan (No Interest)',
    description: 'One free blue/black pen borrow. You dont even have to return it immediately but need to return it.',
    finePrint: "*Valid only if you admit I'm the smarter friend",
    passCode: GIFT_PASS_SYSTEM.codes.coffee,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.coffee,
  },
  {
    id: 'DARE',
    emoji: '🍿',
    title: 'Certified Dare Pass 🔥',
    description: 'Valid for 1 dare of your choice—no backing out, no crying. Only rule: wont get me suspended from school and nothing that costs more than ₹0..',
    finePrint: 'VALIDE ONLY IF YOU GAVE ME ANYTHING TASTELT TO EAT',
    passCode: GIFT_PASS_SYSTEM.codes.movie,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.movie,
  },
  {
    id: 'Doubt-Clearing',
    emoji: '📚',
    title: 'Emergency Doubt-Clearing Pass',
    description: 'Ask any doubt, any subject. I will explain it(it can be related to any topic and if based ona chapter i will take time)',
    finePrint: 'I RAN OUT OF BUDGUT',
    passCode: GIFT_PASS_SYSTEM.codes.dinner,
    claimPhrase: GIFT_PASS_SYSTEM.claimPhrases.dinner,
  },
];

/** 8c. Shared gift pass terms and conditions. */
export const COUPON_TERMS: string[] = [
  '*Coupons are legally binding in the North Pole only.',
  '*Santa acts as witness. Disputes go straight to the elves.',
  '*Unlimited redemptions for the birthday royalty, obviously.',
];

/** 8d. Instructions shown in the How to Claim card. */
export const COUPON_RULES: string[] = [
  'Scratch or tap a pass to reveal its perk, then press Redeem Pass when you are ready.',
  'Confirming the pass stamps it Redeemed and unlocks your personal Santa ki Badi Behen claim phrase.',
  'Tell me the phrase shown on your receipt so i could knows exactly which birthday privilege you accepted.',
  'Each pass is one-use only, but the fine print still applies. Obviously.'
];

export interface WheelPrize {
  label: string;
  emoji: string;
  /** Color for the wheel segment */
  color: string;
}

/** 9. Six Dare Time challenges and their wedge colors. */
export const WHEEL_PRIZES: WheelPrize[] = [
  {
    label: 'Say pickles at the end of every sentence until your turn comes back around.',
    emoji: '🔁',
    color: '#f97316',
  },
  {
    label: 'Let YOUR friend choose your profile picture for 10 minutes',
    emoji: '🖼️',
    color: '#facc15',
  },
  {
    label: 'Impersonate another player in a fuuny way until the group guesses who it is',
    emoji: '🎭',
    color: '#22c55e',
  },
  {
    label: 'Tell your most embarrassing story in movie-trailer voice',
    emoji: '🎬',
    color: '#f472b6',
  },
  {
    label: 'Pretend a pillow is a crush and give a 30-second pep talk',
    emoji: '🤡',
    color: '#38bdf8',
  },
  {
    label: 'Ultimate Power Card: You can give any dare of your choice to anyone playing. No backing out, no excuses—use this power wisely ',
    emoji: '👑',
    color: '#a78bfa',
  },
];
