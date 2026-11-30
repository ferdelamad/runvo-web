import type { Dictionary } from "@/lib/dictionary";

/**
 * The owner in every demo is Yaz, and her studio is fictional. Client names
 * are invented; links are shortened so no real payment page is implied.
 *
 * Every claim here is checked against the booking-bot repo (28 Nov 2026):
 * WhatsApp is the only client channel, deposits are Square links, the intro
 * voice note is on, and there are no reminders or reschedules.
 */
export const en: Dictionary = {
  locale: "en",

  meta: {
    tagline: "Runvo staffs businesses of one.",
    description:
      "The front desk and the assistant you could never afford to hire. Runvo answers WhatsApp in Spanish or English, books into Square, takes the deposit, and hands you the rest.",
    keywords: [
      "AI front desk",
      "WhatsApp booking",
      "salon booking automation",
      "bilingual receptionist",
      "Square appointments deposit",
      "solo business",
    ],
  },

  common: {
    skipToContent: "Skip to content",
    navLabel: "Main",
    footerNavLabel: "Footer",
    languageLabel: "Language",
    menuLabel: "Menu",
    joinShort: "Join",
    join: "Join the waitlist",
  },

  navLinks: [
    { href: "#how", label: "How it works" },
    { href: "#roles", label: "Roles" },
    { href: "#trust", label: "Trust" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    badge: "Live on WhatsApp · onboarding the first studios",
    titleLead: "Meet your",
    titleRest: "front desk.",
    ledeLead: "Runvo staffs businesses of one.",
    lede: "It answers your messages in Spanish or English, books into your booking app and takes the deposit, while your hands stay on your client.",
    ctaPrimary: "Join the waitlist",
    ctaSecondary: "See it work",
    proofPoints: ["Works day and night", "Spanish and English", "Set up in a week"],
  },

  frontDesk: {
    contact: "Ana R.",
    initials: "AR",
    channel: "WhatsApp · 9:02 PM",
    typing: "typing…",
    waiting: "Waiting for Ana to finish…",
    voiceLabel: "Yaz’s voice, recorded once",
    thread: [
      { side: "in", text: "Hi! Do you have anything tomorrow for a lash fill?" },
      { side: "in", text: "after 3 if possible 🙏" },
      {
        side: "out",
        voice: "0:12",
        text: "“Hi, it’s Yaz! I’m with a client, so my virtual assistant is helping me book.”",
      },
      {
        side: "out",
        text: "Tomorrow after 3 I have 3:30 or 4:30 PM. A fill is $65 and takes about an hour. Which works?",
      },
      { side: "in", text: "4:30 please" },
      {
        side: "out",
        text: "You’re set for Thu 4:30 PM ✨ A $15 deposit holds it, and it comes off your service:",
        link: { title: "Pay $15 deposit · Yaz Studio", url: "square.link/u/…" },
      },
    ],
    paidTitle: "Deposit paid · booked in Square",
    paidDetail: "Thu 4:30 PM · Lash fill · $65",
    calendarHeader: "Your calendar",
    notices: {
      header: "Notifications",
      time: "now",
      booked: { title: "📅 New booking", body: "Ana R. · Thu 4:30 PM · Lash fill · $65" },
      paid: { title: "💳 Deposit paid", body: "$15 from Ana R. · noted on the appointment" },
    },
    footnote: "9:02 PM. Your day was already over.",
  },

  problem: {
    eyebrow: "The problem",
    statement: {
      plain:
        "Every business big enough to afford a receptionist has one. Yours is a phone on silent in a drawer, so the client who texts at 9pm books whoever answers first. Runvo",
      accent: " answers in seconds, speaks their language and knows your real prices and openings,",
      rest: " then books the appointment and collects the deposit.",
    },
    bars: {
      slow: {
        label: "Without a front desk",
        value: "10 hrs",
        from: "9:00 PM · they ask",
        to: "7:00 AM · you reply",
      },
      fast: {
        label: "With Runvo",
        value: "Seconds",
        from: "9:00 PM · they ask",
        to: "9:01 PM · they’re booked",
      },
    },
    roi: {
      line: "The 9pm message becomes a 9pm booking.",
      sum: "At $150 a visit, the first booking it saves pays for the month.",
    },
  },

  features: {
    eyebrow: "How it works",
    title: "Everything you’d want at the front desk.",
    lede: "It books the way you would, because it reads your prices, your hours and your booking app. Not a script.",
    campaign: {
      title: "Knows your campaigns.",
      body: "Running an ad or a promotion? Clients who come from it get a conversation built around that offer: your price, your dates and your words, from the first message to the booking.",
      tag: "Came from your ad · November promotion",
      ask: "Hi! I saw the 20% off lash lift, is it still on?",
      reply: "It is! A lash lift is $60 instead of $75 until Nov 30. Want me to find you a time this week?",
    },
    voice: {
      title: "Answers in your voice.",
      body: "Record the answers that matter most once: your hello, your first-visit advice, your current promo. It sends them as voice notes at the right moment, so clients hear you, not a bot.",
      ask: "first time getting lashes, how long does it take?",
      from: "Yaz",
      duration: "0:14",
      caption: "“A first full set takes about two hours. Come comfy, skip the mascara, and bring a playlist.”",
    },
    deposit: {
      title: "Takes the deposit.",
      body: "Every booking gets its own Square link: card, Apple Pay or Google Pay. You hear the moment it’s paid, and the day before if it isn’t.",
      message: "A $15 deposit holds your spot:",
      linkTitle: "Pay $15 · Yaz Studio",
      url: "square.link/u/…",
      pending: "Waiting for payment",
      paid: "Paid · noted on the appointment",
      notice: "Deposit paid by Ana R.",
    },
    language: {
      title: "Answers in their language.",
      body: "Spanish or English, whichever they wrote in. If they switch halfway, it follows.",
      label: "Language of the conversation",
      options: ["English", "Español"],
      threads: [
        {
          ask: "How much is brow lamination?",
          reply: "Brow lamination is $85 and takes an hour. Saturday I have 10:00 AM or 2:30 PM.",
        },
        {
          ask: "Cuánto cuesta el brow lamination?",
          reply: "El brow lamination es $85 y toma una hora. El sábado tengo 10:00 am o 2:30 pm.",
        },
      ],
    },
    returning: {
      title: "Remembers every client.",
      body: "A regular client isn’t greeted like a stranger, and a chat already under way isn’t started over.",
      tag: "Returning client · 6 visits",
      ask: "hi! can I come in next week?",
      reply: "Hi Marisol! Of course. Your usual brow lamination? Tuesday I have 11:00 AM or 3:00 PM.",
    },
    square: {
      title: "Books straight into your booking app.",
      body: "Only the openings your booking app says are free, never outside your hours. New clients arrive with their email.",
      day: "Thursday",
      newLabel: "Booked by Runvo",
      slots: [
        { time: "11:00", label: "Marisol · Brow lamination" },
        { time: "1:30", label: "Kim · Lash fill" },
        { time: "4:30", label: "Ana R. · Lash fill", isNew: true },
      ],
    },
  },

  roles: {
    eyebrow: "The team",
    title: "Give each role a job.",
    lede: "Start with the Front Desk. Add the Assistant when you want one that works for you instead of your clients.",
    items: [
      {
        key: "desk",
        name: "Front Desk",
        price: "from $149/mo",
        status: "available",
        body: "Talks to your clients on WhatsApp. Answers, books and takes the deposit.",
      },
      {
        key: "assistant",
        name: "Assistant",
        price: "$99/mo",
        status: "available",
        body: "Talks to you on Telegram. Books from a text, and tells you who to ask for a review and who stopped coming.",
      },
      {
        key: "marketer",
        name: "Marketer",
        price: null,
        status: "soon",
        body: "Keeps you visible while your hands are busy: posts, content, and the nudges that bring past clients back.",
      },
    ],
    badges: { available: "Available now", soon: "Coming soon" },
    tablistLabel: "What each role does",
    scenes: [
      {
        role: 0,
        chip: "Answers in Spanish",
        title: "Answers in the language they wrote in.",
        body: "Rocío wrote in Spanish, so it answered in Spanish, with your real price and your real openings, while you were mid-appointment.",
        demo: {
          kind: "client-chat",
          contact: "Rocío M.",
          initials: "RM",
          channel: "WhatsApp · 1:12 PM",
          thread: [
            { side: "in", text: "Hola! Cuánto cuesta el brow lamination?" },
            {
              side: "out",
              text: "¡Hola Rocío! El brow lamination es $85 y toma una hora. ¿Te aparto un espacio?",
            },
            { side: "in", text: "sí, el sábado si se puede" },
            {
              side: "out",
              text: "El sábado tengo 10:00 am o 2:30 pm. ¿Cuál te queda mejor?",
            },
          ],
        },
      },
      {
        role: 1,
        chip: "Books from a text",
        title: "Booked from one text.",
        body: "Type it the way you’d text a coworker. It shows you the booking and waits for your Confirm before anything reaches Square.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · NOTIFICATIONS",
          link: "square.link/u/…",
          steps: [
            { from: "owner", body: "put ana in tomorrow 4:30, lash fill" },
            {
              title: "📅 New appointment",
              body: "Thu 4:30 PM · Ana R. · Lash fill · $65",
              buttons: [
                { label: "✓ Confirm", tap: true },
                { label: "Cancel", muted: true },
              ],
            },
            { body: "✅ Booked in Square. Here’s the deposit message to paste to Ana:" },
            { body: "Hi Ana! You’re set for Thu 4:30 PM. A $15 deposit holds it: {link}" },
          ],
        },
      },
      {
        role: 1,
        chip: "Asks for reviews",
        title: "Asks for the review. You tap send.",
        body: "45 minutes after closing it tells you who hasn’t been asked, drafts each message, and hands you the send. It never asks the same client twice.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · TONIGHT",
          link: "g.page/r/CTK4G…/review",
          steps: [
            {
              title: "🌙 End of day",
              body: "You saw 4 client(s) today — 2 still haven’t been asked for a review.",
              buttons: [
                { label: "See the list", tap: true },
                { label: "Not today", muted: true },
              ],
            },
            {
              title: "🌟 Reviews — today",
              body: "2 client(s) still without a review invite.",
              list: ["1. Valeria Ortiz Mena · 10:00", "2. Camila Rueda Soto · 17:00"],
              buttons: [
                { label: "✓ 1. Valeria" },
                { label: "🚫", muted: true },
                { label: "✓ 2. Camila" },
                { label: "🚫", muted: true },
                { label: "✍️ Draft (2)", full: true, tap: true },
              ],
            },
            { body: "✍️ Drafting 2 message(s)…" },
            {
              title: "1. Valeria Ortiz Mena",
              body: "Hi Valeria, thanks for coming in today! 🌟 If you loved your appointment, a quick review would help us so much: {link}\n\nAnd as a thank-you, here’s 15% off your next visit with the code COMEBACK15. See you soon! — Yaz",
              buttons: [{ label: "💬 WhatsApp ↗" }, { label: "📱 SMS ↗" }],
            },
            { body: "✅ 2 ready. Tap WhatsApp or SMS on each one to send it." },
          ],
        },
      },
      {
        role: 1,
        chip: "Wins clients back",
        title: "Notices who stopped coming.",
        body: "Monday at 9 it lists the clients who haven’t been back and have nothing booked, with a message ready for each. It won’t write to anyone who already has an appointment.",
        demo: {
          kind: "nudge",
          header: "ASSISTANT · MONDAY 9:00 AM",
          link: "book.runvo.io/yaz",
          steps: [
            {
              title: "☀️ Monday · win-back",
              body: "3 clients haven’t been in for 60+ days and have nothing booked:",
              list: [
                "1. Lucía Ferrer · last visit Jun 12",
                "2. Dani Rojas · Jun 20",
                "3. Rosa Peña · Jul 2",
              ],
              buttons: [
                { label: "✍️ Draft (3)", tap: true },
                { label: "Not this week", muted: true },
              ],
            },
            { body: "✍️ Drafting 3 message(s)…" },
            {
              title: "1. Lucía Ferrer",
              body: "Hi Lucía! It’s been a little while 💛 I have a few openings this week if you’d like your usual — grab one here: {link}",
              buttons: [{ label: "💬 WhatsApp ↗" }, { label: "📱 SMS ↗" }],
            },
            {
              body: "✅ 3 ready. Anyone with an appointment already on the books was left off the list.",
            },
          ],
        },
      },
      {
        role: 2,
        chip: "Keeps you visible",
        title: "Keeps you visible.",
        body: "Posts, content, and the nudges that bring past clients back. It isn’t built yet; join the waitlist and you’ll hear first.",
        demo: { kind: "soon" },
      },
    ],
    integrations: "Works with Square. More booking platforms on the way.",
    soonNote: "Still asleep. Coming soon.",
  },

  trust: {
    eyebrow: "Trust",
    title: "It answers. It doesn’t guess.",
    body: "The question isn’t whether an AI answers messages. It’s whether it will embarrass you in front of a client who has been coming for three years.",
    toggle: { label: "Compare", guess: "A bot that guesses", runvo: "Runvo" },
    guess: {
      header: "WhatsApp · Ana R.",
      ask: "Do you do microblading? How much is it?",
      reply: "Yes! Microblading is usually around $300–$500. Want to book this week? 😊",
      verdict: "Not on your menu. Not your price. Now it’s your problem.",
    },
    demo: {
      clientHeader: "WhatsApp · Ana R.",
      ask: "Do you do microblading? How much is it?",
      reply: "Let me check with Yaz and get right back to you.",
      ownerHeader: "Notifications · you",
      handoffTitle: "Handed to you",
      handoffBody:
        "Ana asked about microblading. It isn’t on your service list, so I didn’t quote anything.",
      muted: "Quiet on Ana’s thread until you reply",
    },
    rules: [
      {
        lead: "Prices come from your real catalog.",
        rest: "Never “around”, never a range you didn’t set.",
      },
      {
        lead: "Medical, refunds, complaints and legal go straight to you.",
        rest: "Those never reach the AI at all: a filter in front of it, not an instruction to it.",
      },
      {
        lead: "When it doesn’t know, it hands off and goes quiet.",
        rest: "It sends you a notification and stays out of that thread until you’ve answered.",
      },
      {
        lead: "It says it’s virtual.",
        rest: "Once per conversation, because California requires it, and because your clients deserve to know.",
      },
      {
        lead: "Review asks and win-backs wait for your thumb.",
        rest: "It drafts them. You send them, from your own phone.",
      },
      {
        lead: "Off in one tap.",
        rest: "Your inbox is yours again the second you want it.",
      },
    ],
  },

  facts: {
    eyebrow: "In numbers",
    title: "Numbers that add up.",
    results: {
      label: "In the studios running it",
      items: [
        { value: "15hrs", label: "saved every month on repetitive tasks" },
        { value: "60%", label: "of bookings happen while you’re closed or with a client" },
        { value: "30%", label: "increase in revenue" },
      ],
      footnote: "Based on current customer data and feedback. Updated as more studios come on.",
    },
  },

  pricing: {
    eyebrow: "Pricing",
    title: "One appointment a month pays for it.",
    tiers: [
      {
        name: "Front Desk",
        price: "from $149",
        note: "Answers, books and takes the deposit. Priced by how many inboxes you run.",
        featured: false,
        roles: ["desk"],
      },
      {
        name: "Assistant",
        price: "$99",
        note: "The one that works for you instead of your clients.",
        featured: false,
        roles: ["assistant"],
      },
      {
        name: "Both",
        price: "$199",
        note: "Your front desk and your assistant, hired together.",
        featured: true,
        roles: ["desk", "assistant"],
      },
    ],
    perMonth: "/mo",
    cta: "Join the waitlist",
    closer:
      "At $150 an appointment, the Front Desk pays for itself the first time it catches one you’d have missed. And a client you keep isn’t one appointment. It’s every visit they’d have made this year.",
    fine: "Month to month. Cancel in one message.",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions owners ask first.",
    lede: "The short answers. For anything else, write to hola@runvo.io and a person replies.",
    items: [
      {
        q: "Does it replace my booking app?",
        a: "No. Runvo works on top of Square, with more platforms on the way. Appointments it books land in the calendar you already use, and anything you book yourself shows up when you ask it what your day looks like.",
      },
      {
        q: "Which inboxes does it answer?",
        a: "WhatsApp, today. Other inboxes aren’t live yet, and this page will say so the day one is.",
      },
      {
        q: "How do deposits work?",
        a: "Each booking gets its own Square payment link, paid by card, Apple Pay or Google Pay. You get a Telegram message when it’s paid, and it’s written onto the appointment. If it’s still unpaid the day before, you hear about that too.",
      },
      {
        q: "What happens when it doesn’t know something?",
        a: "It stops, tells the client it’s checking with you, and pings you on Telegram. It stays quiet on that conversation until you’ve answered. Medical, refund, complaint and legal messages never reach the AI at all. They come straight to you.",
      },
      {
        q: "Will my clients know they’re talking to an assistant?",
        a: "Yes. It says so once per conversation, in your recorded voice note or in writing. That’s the law in California, and it’s also how you keep their trust.",
      },
      {
        q: "What does the Assistant do that the Front Desk doesn’t?",
        a: "The Front Desk talks to your clients. The Assistant talks to you: book someone from a text, ask what today looks like, and get nudged, at close about reviews and on Monday about clients who stopped coming. Everything it drafts, you send.",
      },
      {
        q: "How long does setup take, and is there a contract?",
        a: "About a week. You share your services, prices, hours and the rules you want it to follow; we connect Square and WhatsApp and run it beside you for the first few days. No contract: month to month, cancel in one message.",
      },
    ],
  },

  waitlist: {
    title: "Be first.",
    lede: "Onboarding the first ten businesses now. You’ll hear from a person, not an autoresponder.",
    promises: ["Set up in a week", "Spanish and English", "Cancel any time"],
    emailLabel: "Your email",
    placeholder: "you@yourbusiness.com",
    submit: "Join the waitlist",
    submitting: "Joining…",
    success: "You’re on the list. I’ll write to you myself this week.",
    errors: {
      "invalid-email": "That address doesn't look right — mind checking it?",
      "save-failed": "Something broke on our end. Try again, or write to hola@runvo.io.",
    },
  },

  footer: {
    legal: "Runvo · California · Staffing businesses of one.",
    otherLanguage: "Leer en español",
  },
};
