import { readEventsFromRepo } from "@/lib/github";
import type { Lang } from "@/lib/i18n";
import AdminEventCard from "./AdminEventCard";

// Reads the live list from the repo, so edits show up immediately (before the redeploy).
export default async function EventList({ lang }: { lang: Lang }) {
    const list = (await readEventsFromRepo()).sort((a, b) => b.date.localeCompare(a.date));
    if (!list.length) return <p className="opacity-70">No events yet.</p>;
    return (
        <div className="space-y-6">
            {list.map(e => <AdminEventCard key={e.slug} event={e} lang={lang} />)}
        </div>
    );
}
