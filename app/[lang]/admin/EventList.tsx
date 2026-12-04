import CopyButton from "@/lib/CopyButton";
import { events } from "@/data/events";
import { cardUrl, instagramCaption, whatsappText } from "@/lib/events";
import type { Lang } from "@/lib/i18n";

// Ready-to-copy announcements for events that are already published.
export default function EventList({ lang }: { lang: Lang }) {
    const list = [...events].sort((a, b) => b.date.localeCompare(a.date));
    return (
        <div className="space-y-8">
            {list.map(e => {
                const wa = whatsappText(e, lang);
                const ig = instagramCaption(e, lang);
                return (
                    <section key={e.slug} className="card bg-base-300 p-6">
                        <h3 className="text-xl font-bold mb-4">{e.title[lang]}{e.draft && " (draft)"}</h3>
                        <div className="grid gap-6 lg:grid-cols-3">
                            <div>
                                <div className="flex items-center justify-between mb-2"><h4 className="font-bold">WhatsApp</h4><CopyButton text={wa} /></div>
                                <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{wa}</pre>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-2"><h4 className="font-bold">Instagram caption</h4><CopyButton text={ig} /></div>
                                <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{ig}</pre>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold">Instagram image</h4>
                                    <a className="btn btn-primary btn-sm" href={cardUrl(e, lang)} download={`${e.slug}.png`}>Download</a>
                                </div>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={cardUrl(e, lang)} alt={`Card for ${e.title[lang]}`} className="rounded-box w-full max-w-xs" />
                            </div>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
