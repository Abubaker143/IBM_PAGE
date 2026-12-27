/* =========================================================
   IBP — International Business Powertalks
   Editable Content & Timing Configuration
   Change any text, tier bullet, link, or timing window here
   without touching HTML, CSS, or JS logic.
   ========================================================= */

window.CONFIG = {
  brand: {
    shortName: "IBP",
    fullName: "International Business Powertalks",
    inviteLabel: "Personal Invite · Invite-Only Podcast",
    taglineLine1: "Where Decision Makers Speak.",
    taglineLine2: "Where Pain Points Get Solved.",
    motto: "Real Conversations · Real Insights · Real Impact",
    launchBadge: "January 2027 Launch · Limited Slots",
    deadlineText: "Book before Christmas to get your podcast launched in January 2027.",
    logo: "media/ibp-logo.jpg",
    poster: "media/ibp-poster.jpg",
    hostStudio: "media/host-studio.jpg",
    hostPortrait: "media/host-portrait.jpg"
  },

  media: {
    clips: [
      { id: "vid_1", src: "media/vid_1.mp4", duration: 4.032, start: 0.000, cropBars: true },
      { id: "vid_2", src: "media/vid_2.mp4", duration: 4.032, start: 4.032, cropBars: true },
      { id: "vid_3", src: "media/vid_3.mp4", duration: 4.032, start: 8.064, cropBars: true },
      { id: "vid_4", src: "media/vid_4.mp4", duration: 10.027, start: 12.096, cropBars: false }
    ],
    crossfadeSec: 0.35,
    posterFrame: "media/host-studio.jpg"
  },

  /* Total duration (seconds) for the full Auto Tour scroll-through */
  autoTourDurationSec: 22,

  contact: {
    whatsappDisplay: "9087337977",
    whatsappNumber: "919087337977",
    replyKeyword: "Yes",
    defaultMessage:
      "Yes! I received the personal invite for IBP - International Business Powertalks and would like to reserve a slot for January 2027.",
    proBonoMessage:
      "Yes! I'm interested in booking the Pro-Bono Tier (Free) slot on IBP - International Business Powertalks for January 2027.",
    sponsoredMessage:
      "Yes! I'm interested in booking the Sponsored Tier (£25 / ₹2,951) slot on IBP - International Business Powertalks for January 2027."
  },

  host: {
    eyebrow: "01 — The Host",
    name: "Sowbarniga Jayakumar",
    role: "Host of IBP · Founder & CEO",
    intro:
      "This is an invite-only podcast for Decision Makers & Founding Teams to educate their ICPs on real pain points — turning sharp conversations into practical authority.",
    ventures: [
      {
        name: "Shiga Corp",
        tag: "Founder & CEO"
      },
      {
        name: "Tholainoku Ventures",
        tag: "Founder & CEO"
      },
      {
        name: "Nishwaa Yoga Foundation",
        tag: "Founder & CEO"
      }
    ],
    stats: [
      { value: "60", unit: "min", label: "Structured Deep-Dive" },
      { value: "5", unit: "x", label: "Global Release Platforms" },
      { value: "Jan", unit: "'27", label: "Next Launch Cohort" }
    ]
  },

  model: {
    eyebrow: "02 — Interview Model",
    title: "The 30-20-10",
    titleAccent: "Format",
    subtitle:
      "Every episode is engineered for clarity — no fluff, no generic pitches. Just real buyer pain points, honest market perspective, and actionable takeaways.",
    parts: [
      {
        minutes: "30",
        unit: "mins",
        heading: "Pain Points",
        detail: "Active Interaction & Pain Point Exploration",
        desc: "Uncover the exact bottlenecks your Ideal Customer Profile faces day to day.",
        ratio: 50
      },
      {
        minutes: "20",
        unit: "mins",
        heading: "Competitor Analysis",
        detail: "Retrospection & Competitor Analysis",
        desc: "Examine market gaps, shifting standards, and what truly sets your approach apart.",
        ratio: 33.3
      },
      {
        minutes: "10",
        unit: "mins",
        heading: "Solutions & Action Items",
        detail: "Ideas, Solutions & Action Items",
        desc: "Deliver sharp frameworks and immediate next steps decision makers can execute.",
        ratio: 16.7
      }
    ]
  },

  tiers: {
    eyebrow: "03 — Guest Participation",
    title: "Choose Your",
    titleAccent: "Tier",
    subtitle: "Both tiers feature the full 60-minute 30-20-10 studio interview session.",
    items: [
      {
        id: "probono",
        badge: "Pro-Bono Tier",
        price: "Free",
        subprice: "Invite-only · No charge",
        featured: false,
        cta: "Claim Pro-Bono Slot",
        messageKey: "proBonoMessage",
        features: [
          "Standard 30-20-10 podcast interview session",
          "Published as an unlisted video on YouTube and Gated Spotify podcast (accessible and shareable strictly via your private link)",
          "One Promotional Reel / Short"
        ]
      },
      {
        id: "sponsored",
        badge: "Sponsored Tier · Optional",
        price: "£25",
        altPrice: "/ ₹2,951",
        subprice: "Full distribution + custom memento",
        featured: true,
        highlightTag: "Best Value · Rs.5,000/- Bonus",
        cta: "Reserve Sponsored Tier",
        messageKey: "sponsoredMessage",
        features: [
          "Full public release across all 5 platforms (Spotify, YouTube, LinkedIn, Facebook & Instagram)",
          "Special promotional credits, brand/product showcase & Business Portfolio Highlight",
          "Complimentary Memento worth Rs.5,000/-: A custom Personal Branding Portfolio or Business Landing Page designed for you",
          "Unlimited reels and shorts as required for the podcast along with promotional credits to you"
        ]
      }
    ],
    platforms: ["Spotify", "YouTube", "LinkedIn", "Facebook", "Instagram"]
  },

  /* Navigation targets map directly to scroll segment IDs */
  nav: [
    { label: "Invite", target: "home" },
    { label: "Host", target: "host" },
    { label: "30-20-10", target: "model" },
    { label: "Tiers", target: "tiers" },
    { label: "Book Slot", target: "contact" }
  ],

  /* ---------------------------------------------------------
     SCROLL TIMELINE SEGMENTS (calibrated across vid_1 -> vid_4)
     vid_1: 0.000 - 4.032  (Walks into golden arch, smiles)
     vid_2: 4.032 - 8.064  (Turns to desk, takes her seat)
     vid_3: 8.064 - 12.096 (Adjusts IBP mic, opens notebook)
     vid_4: 12.096 - 22.123 (Stands, walks gallery, touches screen, waves, smiles)
     from === to creates a HOLD so viewers can read calmly.
     --------------------------------------------------------- */
  segments: [
    { id: "home",    t: [0.00, 0.00],  h: 0.70 },
    { id: "tr-1",    t: [0.00, 3.30],  h: 0.90 },
    { id: "tr-1b",   t: [3.30, 8.06],  h: 1.00 },
    { id: "tr-1c",   t: [8.06, 11.50], h: 0.85 },
    { id: "host",    t: [11.50, 11.50], h: 0.95 },
    { id: "tr-2",    t: [11.50, 16.65], h: 1.15 },
    { id: "model",   t: [16.65, 16.65], h: 1.00 },
    { id: "tr-3",    t: [16.65, 18.10], h: 0.80 },
    { id: "tiers",   t: [18.10, 18.10], h: 1.25 },
    { id: "tr-4",    t: [18.10, 19.75], h: 0.80 },
    { id: "contact", t: [19.75, 19.75], h: 1.10 },
    { id: "tr-5",    t: [19.75, 21.65], h: 0.70 },
    { id: "outro",   t: [21.65, 21.65], h: 1.20 }
  ],

  /* Film-time windows when each section panel is visible */
  windows: {
    home:    { inStart: -1.0,  inEnd: 0.00,  outStart: 3.15,  outEnd: 4.10 },
    host:    { inStart: 10.65, inEnd: 11.30, outStart: 11.85, outEnd: 12.60 },
    model:   { inStart: 15.80, inEnd: 16.45, outStart: 16.85, outEnd: 17.35 },
    tiers:   { inStart: 17.50, inEnd: 17.95, outStart: 18.30, outEnd: 18.85 },
    contact: { inStart: 19.15, inEnd: 19.60, outStart: 20.00, outEnd: 20.60 },
    outro:   { inStart: 21.05, inEnd: 21.50, outStart: 99.0,  outEnd: 99.9 }
  },

  /* Virtual-time window for the golden SVG frame around waving Sowbarniga (vid_4: 7.05 -> 8.65s) */
  waveFrameWindow: {
    inStart: 19.15,
    inEnd: 19.72,
    outStart: 20.15,
    outEnd: 20.75
  },

  /* Desktop horizontal film-shift keyframes (vw) over virtual time
     Positive shifts the video right (freeing left side for text).
     Negative shifts the video left (freeing right side for cards). */
  shiftKeyframes: [
    { t: 0.00,  x: 16,  scale: 1.00 },
    { t: 3.30,  x: 14,  scale: 1.00 },
    { t: 7.80,  x: 4,   scale: 1.00 },
    { t: 11.50, x: -12, scale: 1.00 },
    { t: 14.50, x: -12, scale: 1.00 },
    { t: 16.65, x: -13, scale: 1.00 },
    { t: 18.10, x: -18, scale: 1.00 },
    { t: 19.75, x: -16, scale: 1.00 },
    { t: 21.65, x: -15, scale: 1.00 }
  ]
};
