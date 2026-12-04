import CopyButton from "@/lib/CopyButton";
import { events } from "@/data/events";
import { instagramCaption, whatsappText } from "@/lib/events";
import type { Lang } from "@/lib/i18n";

export const metadata = { title: "Announce", robots: { index: false, follow: false } };

// Internal helper (not linked in the navbar): ready-to-paste announcements per event.
// The announcement language (?ann=de|en) is independent of the page language.
export default async function Page({ searchParams }: { searchParams: Promise<{ ann?: string }> }) {
    const { ann } = await searchParams;
    const lang: Lang = ann === "en" ? "en" : "de";

    return (
        <main className="px-10 pt-32 max-w-[150ch] mx-auto">
            <h1 className="text-5xl font-bold mb-2">Announcements</h1>
            <p className="mb-6">
                Language: <a className="link" href="?ann=de">Deutsch</a> | <a className="link" href="?ann=en">English</a>.
                Edit events in <code>data/events.ts</code>, wording in <code>lib/events.ts</code>.
            </p>
            <div className="space-y-10">
                {events.map(e => {
                    const wa = whatsappText(e, lang);
                    const ig = instagramCaption(e, lang);
                    return (
                        <section key={e.slug} className="card bg-base-300 p-6">
                            <h2 className="text-2xl font-bold mb-4">{e.title[lang]}{e.draft && " (draft)"}</h2>
                            <div className="grid gap-6 lg:grid-cols-3">
                                <div>
                                    <div className="flex items-center justify-between mb-2"><h3 className="font-bold">WhatsApp</h3><CopyButton text={wa} /></div>
                                    <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{wa}</pre>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-2"><h3 className="font-bold">Instagram caption</h3><CopyButton text={ig} /></div>
                                    <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{ig}</pre>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-bold">Instagram image</h3>
                                        <a className="btn btn-primary btn-sm" href={`/api/card/${e.slug}?lang=${lang}`} download={`${e.slug}.png`}>Download</a>
                                    </div>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={`/api/card/${e.slug}?lang=${lang}`} alt={`Card for ${e.title[lang]}`} className="rounded-box w-full max-w-xs" />
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>
        </main>
    );
}
