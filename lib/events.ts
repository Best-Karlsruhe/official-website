import { events, type Event, type TemplateKey } from "@/data/events";
import type { Lang } from "@/lib/i18n";

export type { Lang };

export const visibleEvents = () =>
    events.filter(e => !e.draft).sort((a, b) => a.date.localeCompare(b.date));

export const upcoming = (now = new Date()) =>
    visibleEvents().filter(e => new Date(e.date) >= now);

export const past = (now = new Date()) =>
    visibleEvents().filter(e => new Date(e.date) < now).reverse();

export const findEvent = (slug: string) => events.find(e => e.slug === slug);

const loc = (l: Lang) => (l === "de" ? "de-DE" : "en-GB");

export const formatDate = (e: Event, l: Lang = "en") =>
    new Date(e.date).toLocaleDateString(loc(l), { weekday: "long", day: "numeric", month: "long" });

export const formatTime = (e: Event, l: Lang = "en") =>
    new Date(e.date).toLocaleTimeString(loc(l), { hour: "2-digit", minute: "2-digit" }) + (l === "de" ? " Uhr" : "");

const HASHTAGS = "#BEST #BESTKarlsruhe #KIT #Karlsruhe #studentlife";

// Edit the wording here. {placeholders} come from the event.
const intro: Record<Lang, Record<TemplateKey, string>> = {
    de: {
        default: "📣 Neues Event bei BEST Karlsruhe!",
        social: "🎉 Du hast Lust auf einen entspannten Abend mit uns?",
        workshop: "🧠 Neuer Workshop bei BEST Karlsruhe!",
    },
    en: {
        default: "📣 New event at BEST Karlsruhe!",
        social: "🎉 Fancy a relaxed evening with us?",
        workshop: "🧠 New workshop at BEST Karlsruhe!",
    },
};

const labels: Record<Lang, { when: string; where: string; signup: string; all: string }> = {
    de: { when: "Wann", where: "Wo", signup: "Anmeldung", all: "Alle Studierenden sind willkommen, bring gern Freunde mit!" },
    en: { when: "When", where: "Where", signup: "Sign up", all: "All students are welcome, bring friends!" },
};

// One language block of the WhatsApp message.
function whatsappBlock(e: Event, l: Lang): string {
    const t = labels[l];
    return [
        intro[l][e.template ?? "default"],
        "",
        `*${e.title[l]}*`,
        e.description[l],
        "",
        `🗓 ${t.when}: ${formatDate(e, l)}, ${formatTime(e, l)}`,
        `📍 ${t.where}: ${e.location[l]}`,
        ...(e.mapUrl ? [e.mapUrl] : []),
        ...(e.signup ? [`✅ ${t.signup}: ${e.signup}`] : []),
        "",
        t.all,
    ].join("\n");
}

// WhatsApp: German first, then English.
export const whatsappText = (e: Event): string =>
    [whatsappBlock(e, "de"), "――――――――", whatsappBlock(e, "en")].join("\n\n");

// Instagram: English only.
export function instagramCaption(e: Event): string {
    const l: Lang = "en";
    const t = labels[l];
    return [
        intro[l][e.template ?? "default"],
        "",
        e.title[l],
        e.description[l],
        "",
        `🗓 ${formatDate(e, l)}, ${formatTime(e, l)}`,
        `📍 ${e.location[l]}`,
        e.mapUrl ?? "",
        e.signup ? `✅ ${t.signup}: Link in Bio` : "",
        "",
        t.all,
        "",
        HASHTAGS,
    ].filter((line, i, a) => !(line === "" && a[i - 1] === "")).join("\n");
}

export function cardUrl(e: Pick<Event, "slug" | "title" | "date" | "location">, lang: Lang) {
    // t/d/l let the card render before the redeploy that publishes the event (admin only)
    const q = new URLSearchParams({ lang, tde: e.title.de, ten: e.title.en, d: e.date, lde: e.location.de, len: e.location.en });
    return `/api/card/${e.slug}?${q}`;
}
