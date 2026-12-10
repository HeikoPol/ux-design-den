/**
 * The upcoming session. Read by the home page card and by the Event JSON-LD in
 * lib/seo.ts, so the two can't disagree.
 *
 * Set to null when nothing is scheduled: the card falls back to its "to be
 * announced" state and the Event markup is omitted — Google penalises Event
 * schema that doesn't describe a real dated event. After the date passes,
 * move the entry into pastEvents in HomePage.tsx and set this back to null.
 */
/** A responsive image set: /events/<name>-<w>.avif|webp at each listed width. */
export type EventArt = { name: string; widths: number[]; width: number; height: number };

export function artSrcSet(art: EventArt, ext: "avif" | "webp"): string {
  return art.widths.map((w) => `/events/${art.name}-${w}.${ext} ${w}w`).join(", ");
}

export type NextEvent = {
  title: string;
  /** ISO 8601 with offset — what schema.org wants, and unambiguous across DST. */
  start: string;
  /** Omit when the listing gives no end ("6 PM onwards"); never guess one. */
  end?: string;
  /** Human labels, kept next to the ISO values so nobody has to derive them. */
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  /** One or two sentences for the card. */
  blurb: string;
  /** Fuller text for the structured data. */
  description: string;
  href: string;
  /** Site-relative path to a self-hosted image for the Event markup. */
  image: string;
  /** Responsive set for the card. Optional: without it the card shows the shader. */
  art?: EventArt;
  free: boolean;
  /**
   * Set when another group runs the event and UX Den is a partner. Becomes the
   * Event organizer and swaps the card's Luma wording for `cta`/`linkSite`.
   */
  organizer?: { name: string; url: string };
  /** Card call to action. Defaults to the Luma RSVP wording. */
  cta?: string;
  /** Where `href` lands, for the card's accessible name. Defaults to "Luma". */
  linkSite?: string;
};

export const nextEvent: NextEvent | null = {
  title: "Holiday Social for Creatives",
  // Doors at 6 PM PST; Creative Pulse lists no end time, so there is none here.
  start: "2026-12-17T18:00:00-08:00",
  dateLabel: "Thu, Dec 17",
  timeLabel: "6 PM onwards",
  venue: "The Portside Pub",
  address: {
    streetAddress: "7 Alexander St",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    postalCode: "V6A 1E9",
    addressCountry: "CA",
  },
  blurb:
    "We're joining Creative Pulse and six other creative communities for their holiday social in Gastown. Bring warm clothes or new socks for the clothing drive, and ID: it's 19+.",
  description:
    "Creative Pulse's annual Holiday Social for commercial creatives in Vancouver, with partner communities UX Den, Vancouver Marketing Hub, Type Brigade, DesCan Vancouver, DEBRIEF CAFE, CAPIC Vancouver and Vancouver Mograph. Doors open at 6 PM at The Portside Pub in Gastown. There's gingerbread making and a drive collecting warm clothing and new socks for people experiencing homelessness. Attendees must be 19+ and bring valid government-issued ID. Tickets are sold through Creative Pulse.",
  href: "https://creativepulse.co/vancouver-industry-social/",
  image: "/events/holiday-social-2026.jpg",
  // The crowd half of Creative Pulse's poster; the card is square and the
  // poster is 2:1 with its text on the right, so a centre crop would split it.
  art: { name: "holiday-social-2026", widths: [600, 900], width: 900, height: 900 },
  free: false,
  organizer: { name: "Creative Pulse", url: "https://creativepulse.co/" },
  cta: "Tickets via Creative Pulse",
  linkSite: "Creative Pulse",
};

/**
 * A known date for the next session before its details are settled. Shown on
 * the placeholder card; deliberately not enough for Event markup, which needs
 * a name and a venue. Set to null when even the date is unknown.
 */
export const nextEventHint: string | null = null;
