// Event shape. The data lives in data/events.json, which the /admin page edits
// (via a bot commit); you can also edit the JSON file by hand on GitHub.
type Bilingual = { de: string; en: string };

export type Event = {
    slug: string;            // url-safe id, e.g. "gamenight-2026-12"
    title: Bilingual;
    date: string;            // ISO local time, e.g. "2026-12-18T19:00"
    location: Bilingual;
    mapUrl?: string;         // optional Google Maps link for the location
    description: Bilingual;  // 1-2 sentences, shown on the site
    template?: TemplateKey;  // announcement flavour, default "default"
    signup?: string;         // link, if registration is needed
    image?: string;          // e.g. "/photos/gamenight.jpg"
    draft?: boolean;         // draft events are hidden from the site
};

export type TemplateKey = "default" | "social" | "workshop";

import json from "./events.json";
export const events = json as Event[];
