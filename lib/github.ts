import { events as bundled, type Event } from "@/data/events";

// Reads and writes data/events.json through a bot token. The token never reaches the browser.
//   GITHUB_BOT_TOKEN  fine-grained token, "Contents: read and write" on this repo only
//   GITHUB_REPO       default Best-Karlsruhe/official-website
const API = process.env.GITHUB_API_URL ?? "https://api.github.com";
const repo = () => process.env.GITHUB_REPO ?? "Best-Karlsruhe/official-website";
const branch = () => process.env.GITHUB_BRANCH ?? "main";
const PATH = "data/events.json";

const gh = (url: string, init: RequestInit = {}) =>
    fetch(`${API}/repos/${repo()}/contents/${PATH}${url}`, {
        ...init,
        cache: "no-store",
        headers: {
            Authorization: `Bearer ${process.env.GITHUB_BOT_TOKEN}`,
            Accept: "application/vnd.github+json",
            "Content-Type": "application/json",
        },
    });

async function readFile() {
    const res = await gh(`?ref=${branch()}`);
    if (!res.ok) throw new Error(`Could not read events (${res.status})`);
    const file = await res.json() as { content: string; sha: string };
    return { sha: file.sha, list: JSON.parse(Buffer.from(file.content, "base64").toString("utf8")) as Event[] };
}

/** The live list from the repo (newer than the deployed bundle); falls back to the bundle. */
export async function readEventsFromRepo(): Promise<Event[]> {
    if (!process.env.GITHUB_BOT_TOKEN) return bundled;
    try {
        return (await readFile()).list;
    } catch (e) {
        console.error("[events] live read failed, using bundled list", e);
        return bundled;
    }
}

// Read-modify-write with retry, so two people saving at once don't overwrite each other.
async function mutate(change: (list: Event[]) => Event[], message: string): Promise<void> {
    if (!process.env.GITHUB_BOT_TOKEN) throw new Error("GITHUB_BOT_TOKEN is not configured");
    for (let attempt = 0; attempt < 3; attempt++) {
        const { sha, list } = await readFile();
        const next = change(list).sort((a, b) => a.date.localeCompare(b.date));
        const put = await gh("", {
            method: "PUT",
            body: JSON.stringify({
                message,
                content: Buffer.from(JSON.stringify(next, null, 2) + "\n").toString("base64"),
                sha,
                branch: branch(),
            }),
        });
        if (put.ok) return;
        if (put.status !== 409 && put.status !== 422) throw new Error(`Could not save (${put.status})`);
        // sha conflict: someone committed meanwhile, re-read and retry
    }
    throw new Error("Could not save, please try again");
}

export async function addEventToRepo(event: Event): Promise<Event> {
    let saved = event;
    await mutate(list => {
        let slug = event.slug, n = 2;
        while (list.some(e => e.slug === slug)) slug = `${event.slug}-${n++}`;
        saved = { ...event, slug };
        return [...list, saved];
    }, `Add event: ${event.title.en}`);
    return saved;
}

export async function updateEventInRepo(event: Event): Promise<Event> {
    await mutate(list => {
        if (!list.some(e => e.slug === event.slug)) throw new Error("Event not found (already deleted?)");
        return list.map(e => (e.slug === event.slug ? event : e));
    }, `Edit event: ${event.title.en}`);
    return event;
}

export async function deleteEventFromRepo(slug: string): Promise<void> {
    await mutate(list => {
        if (!list.some(e => e.slug === slug)) throw new Error("Event not found (already deleted?)");
        return list.filter(e => e.slug !== slug);
    }, `Delete event: ${slug}`);
}
