import type { Locale } from "@/lib/i18n";

/**
 * The shape of one language's page. Every string a visitor can read lives in a
 * dictionary — `dictionaries/en.ts` and `dictionaries/es.ts` — so the two
 * versions stay structurally identical while the words are written separately.
 * The Spanish one is written, not translated.
 */

export type ChatSide = "in" | "out";

export type ChatMessage = {
  side: ChatSide;
  /** For a voice note, what it says — shown as the caption under the waveform. */
  text: string;
  /** Makes this a voice note of that length, e.g. "0:14". */
  voice?: string;
  /** A payment link the message carries, drawn as WhatsApp's link preview. */
  link?: { title: string; url: string };
};

/** A button attached to a message in the owner's Telegram thread. */
export type NudgeButton = {
  label: string;
  /** The quieter of a pair, e.g. "Not today". */
  muted?: boolean;
  /** Spans the whole row instead of half of it. */
  full?: boolean;
  /** The one the owner taps in the demo, which advances to the next step. */
  tap?: boolean;
};

/**
 * One message in the owner's Telegram thread. Most come from the Assistant;
 * `from: "owner"` is the owner texting it. `{link}` in `body` marks where the
 * shortened review or booking URL sits.
 */
export type NudgeStep = {
  from?: "owner";
  title?: string;
  body: string;
  list?: string[];
  buttons?: NudgeButton[];
};

/** Which character wears the role: the clay dot, the sage square, the butter drop. */
export type RoleKey = "desk" | "assistant" | "marketer";

export type Role = {
  key: RoleKey;
  name: string;
  price: string | null;
  status: "available" | "soon";
  body: string;
};

/** A client-side WhatsApp thread, answered by the Front Desk. */
export type ClientChat = {
  contact: string;
  initials: string;
  channel: string;
  thread: ChatMessage[];
};

export type SceneDemo =
  | ({ kind: "client-chat" } & ClientChat)
  /** The owner's Telegram thread with the Assistant. */
  | { kind: "nudge"; header: string; link: string; steps: NudgeStep[] }
  | { kind: "soon" };

/** One job in the "give each role a job" switcher, with the demo it plays. */
export type Scene = {
  /** Index into `roles.items`. */
  role: number;
  /** The short label on its chip. */
  chip: string;
  title: string;
  body: string;
  demo: SceneDemo;
};

export type Dictionary = {
  /** Mirrors the file's locale; components need it for nested `lang` attributes. */
  locale: Locale;
  meta: {
    tagline: string;
    description: string;
    keywords: string[];
  };
  common: {
    skipToContent: string;
    navLabel: string;
    footerNavLabel: string;
    languageLabel: string;
    menuLabel: string;
    joinShort: string;
    join: string;
  };
  navLinks: { href: string; label: string }[];
  hero: {
    badge: string;
    /** "Meet your" · the Front Desk's face · "front desk." */
    titleLead: string;
    titleRest: string;
    /** The brand line, in clay, that opens the lede. */
    ledeLead: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proofPoints: string[];
  };
  /** The hero's phone: one booking, start to paid deposit. */
  frontDesk: ClientChat & {
    /** The header status while the client is still typing. */
    typing: string;
    /** Shown while it waits for the client to finish a burst of messages. */
    waiting: string;
    /** Under the voice note: whose voice it is. */
    voiceLabel: string;
    paidTitle: string;
    paidDetail: string;
    /** Label over the Square calendar beside the phone. */
    calendarHeader: string;
    /** What the owner sees on Telegram: the booking, then the paid deposit. */
    notices: {
      header: string;
      time: string;
      booked: { title: string; body: string };
      paid: { title: string; body: string };
    };
    footnote: string;
  };
  problem: {
    eyebrow: string;
    /** One sentence, lit word by word as it scrolls; `accent` is the clay part. */
    statement: { plain: string; accent: string; rest: string };
    bars: {
      slow: { label: string; value: string; from: string; to: string };
      fast: { label: string; value: string; from: string; to: string };
    };
    /** The money argument, made where the 9pm → 7am story already lands. */
    roi: { line: string; sum: string };
  };
  features: {
    eyebrow: string;
    title: string;
    lede: string;
    /** A client who came from an ad, answered with that ad's offer. */
    campaign: { title: string; body: string; tag: string; ask: string; reply: string };
    /** A client's question answered with one of the owner's recorded voice notes. */
    voice: {
      title: string;
      body: string;
      ask: string;
      from: string;
      duration: string;
      caption: string;
    };
    deposit: {
      title: string;
      body: string;
      message: string;
      linkTitle: string;
      url: string;
      pending: string;
      paid: string;
      notice: string;
    };
    language: {
      title: string;
      body: string;
      /** Accessible name for the toggle. */
      label: string;
      options: [string, string];
      threads: [{ ask: string; reply: string }, { ask: string; reply: string }];
    };
    returning: { title: string; body: string; tag: string; ask: string; reply: string };
    square: {
      title: string;
      body: string;
      day: string;
      newLabel: string;
      slots: { time: string; label: string; isNew?: boolean }[];
    };
  };
  roles: {
    eyebrow: string;
    title: string;
    lede: string;
    items: Role[];
    badges: { available: string; soon: string };
    scenes: Scene[];
    tablistLabel: string;
    integrations: string;
    soonNote: string;
  };
  trust: {
    eyebrow: string;
    title: string;
    body: string;
    /** The before/after switch over the demo. */
    toggle: { label: string; guess: string; runvo: string };
    guess: { header: string; ask: string; reply: string; verdict: string };
    demo: {
      clientHeader: string;
      ask: string;
      reply: string;
      ownerHeader: string;
      handoffTitle: string;
      handoffBody: string;
      muted: string;
    };
    /** Facts about the product, each with a bold lead and the rest of the line. */
    rules: { lead: string; rest: string }[];
  };
  /** Properties of the product, not customer outcomes — nothing to footnote. */
  facts: {
    eyebrow: string;
    title: string;
    /** Outcomes from studios using it; each label carries the footnote's asterisk. */
    results: {
      label: string;
      items: { value: string; label: string }[];
      footnote: string;
    };
  };
  pricing: {
    eyebrow: string;
    title: string;
    tiers: { name: string; price: string; note: string; featured: boolean; roles: RoleKey[] }[];
    perMonth: string;
    cta: string;
    closer: string;
    fine: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    lede: string;
    items: { q: string; a: string }[];
  };
  waitlist: {
    title: string;
    lede: string;
    promises: string[];
    emailLabel: string;
    placeholder: string;
    submit: string;
    submitting: string;
    success: string;
    errors: Record<WaitlistErrorCode, string>;
  };
  footer: {
    legal: string;
    /** Points at the other locale, written in that locale. */
    otherLanguage: string;
  };
};

/**
 * The Server Action can't read the request locale, so it answers with a code
 * and the form — which knows its own language — picks the sentence.
 */
export type WaitlistErrorCode = "invalid-email" | "save-failed";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((module) => module.en),
  es: () => import("./dictionaries/es").then((module) => module.es),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
