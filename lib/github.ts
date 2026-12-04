import type { Event } from "@/data/events";

// Commits data/events.json through a bot token. The token never reaches the browser.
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

export async function addEventToRepo(event: Event): Promise<Event> {
    if (!process.env.GITHUB_BOT_TOKEN) throw new Error("GITHUB_BOT_TOKEN is not configured");
    for (let attempt = 0; attempt < 3; attempt++) {
        const res = await gh(`?ref=${branch()}`);
        if (!res.ok) throw new Error(`Could not read events (${res.status})`);
        const file = await res.json() as { content: string; sha: string };
        const list = JSON.parse(Buffer.from(file.content, "base64").toString("utf8")) as Event[];

        let slug = event.slug, n = 2;
        while (list.some(e => e.slug === slug)) slug = `${event.slug}-${n++}`;
        const saved = { ...event, slug };
        list.push(saved);
        list.sort((a, b) => a.date.localeCompare(b.date));

        const put = await gh("", {
            method: "PUT",
            body: JSON.stringify({
                message: `Add event: ${saved.title.en}`,
                content: Buffer.from(JSON.stringify(list, null, 2) + "\n").toString("base64"),
                sha: file.sha,
                branch: branch(),
            }),
        });
        if (put.ok) return saved;
        if (put.status !== 409 && put.status !== 422) throw new Error(`Could not save event (${put.status})`);
        // sha conflict: someone else committed meanwhile, re-read and retry
    }
    throw new Error("Could not save event, please try again");
}
