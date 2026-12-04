import type { Event, TemplateKey } from "@/data/events";

const TEMPLATES: TemplateKey[] = ["default", "social", "workshop"];
const slugify = (s: string) =>
    s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

// Turns raw form values into a valid Event, or returns a list of errors.
// If only one language is filled in, it is copied to the other so adding an event stays quick.
export function parseEventInput(get: (k: string) => string): { event?: Event; errors: string[] } {
    const v = (k: string) => get(k).trim();
    const errors: string[] = [];
    const titleDe = v("titleDe") || v("titleEn"), titleEn = v("titleEn") || v("titleDe");
    const descDe = v("descDe") || v("descEn"), descEn = v("descEn") || v("descDe");
    const date = v("date"), location = v("location"), signup = v("signup");
    const template = (v("template") || "default") as TemplateKey;

    if (!titleDe) errors.push("Title is required.");
    if (!descDe) errors.push("Description is required.");
    if (!location) errors.push("Location is required.");
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) errors.push("Date and time are required.");
    if (!TEMPLATES.includes(template)) errors.push("Unknown template.");
    if (signup && !/^https?:\/\//.test(signup)) errors.push("Signup link must start with http(s)://");
    if ([titleDe, titleEn].some(t => t.length > 100) || [descDe, descEn].some(t => t.length > 500) || location.length > 100) errors.push("Text too long.");
    if (errors.length) return { errors };

    return {
        errors,
        event: {
            slug: `${date.slice(0, 10)}-${slugify(titleEn) || "event"}`,
            title: { de: titleDe, en: titleEn },
            date, location,
            description: { de: descDe, en: descEn },
            template,
            ...(signup ? { signup } : {}),
        },
    };
}
