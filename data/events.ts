// Single source of truth for all events.
// Add an event here -> it shows up on the website and on /announce,
// where WhatsApp text, Instagram caption and an image card are generated.
export type Event = {
    slug: string;            // url-safe id, e.g. "gamenight-2026-12"
    title: string;
    date: string;            // ISO local time, e.g. "2026-12-18T19:00"
    location: string;
    description: string;     // 1-2 sentences, shown on the site
    template?: TemplateKey;  // announcement flavour, default "default"
    signup?: string;         // link, if registration is needed
    image?: string;          // e.g. "/photos/gamenight.jpg"
    draft?: boolean;         // draft events are hidden from the site
};

export type TemplateKey = "default" | "social" | "workshop";

export const events: Event[] = [
    {
        slug: "example-gamenight",
        title: "Game Night (example)",
        date: "2026-12-18T19:00",
        location: "TBA",
        description: "Board games and snacks. Replace this example with a real event.",
        template: "social",
        draft: true,
    },
];
