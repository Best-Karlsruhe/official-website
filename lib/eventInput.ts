import type { Event, TemplateKey } from "@/data/events";

const TEMPLATES: TemplateKey[] = ["default", "social", "workshop"];
const slugify = (s: string) =>
    s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

// Turns raw form values into a valid Event, or returns a list of errors.
// If only one language is filled in, it is copied to the other so adding an event stays quick.
export function parseEventInput(get: (k: string) => string, existingSlug?: string): { event?: Event; errors: string[] } {
    const v = (k: string) => get(k).trim();
    const errors: string[] = [];
    const titleDe = v("titleDe") || v("titleEn"), titleEn = v("titleEn") || v("titleDe");
    const descDe = v("descDe") || v("descEn"), descEn = v("descEn") || v("descDe");
    const locDe = v("locationDe") || v("locationEn"), locEn = v("locationEn") || v("locationDe");
    const date = v("date"), signup = v("signup"), mapUrl = v("mapUrl"), draft = v("draft") === "on";
    const template = (v("template") || "default") as TemplateKey;

    if (!titleDe) errors.push("Title is required.");
    if (!descDe) errors.push("Description is required.");
    if (!locDe) errors.push("Location is required.");
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) errors.push("Date and time are required.");
    if (!TEMPLATES.includes(template)) errors.push("Unknown template.");
    if (signup && !/^https?:\/\//.test(signup)) errors.push("Signup link must start with http(s)://");
    if (mapUrl && !/^https?:\/\//.test(mapUrl)) errors.push("Maps link must start with http(s)://");
    if (mapUrl.length > 300) errors.push("Maps link too long.");
    if ([titleDe, titleEn].some(t => t.length > 100) || [descDe, descEn].some(t => t.length > 500) || [locDe, locEn].some(t => t.length > 100)) errors.push("Text too long.");
    if (errors.length) return { errors };

    return {
        errors,
        event: {
            slug: existingSlug ?? `${date.slice(0, 10)}-${slugify(titleEn) || "event"}`,
            title: { de: titleDe, en: titleEn },
            date, location: { de: locDe, en: locEn },
            description: { de: descDe, en: descEn },
            template,
            ...(mapUrl ? { mapUrl } : {}),
            ...(signup ? { signup } : {}),
            ...(draft ? { draft: true } : {}),
        },
    };
}
