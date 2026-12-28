"use client";
import { useActionState } from "react";
import CopyButton from "@/lib/CopyButton";
import { cardUrl, instagramCaption, whatsappText } from "@/lib/events";
import type { Event } from "@/data/events";
import { combineDateTime, parseTime } from "@/lib/time24";
import type { AddState } from "./actions";

export function Announcements({ event: e, title }: { event: Event; title?: string }) {
    const wa = whatsappText(e), ig = instagramCaption(e);
    return (
        <div className="card bg-base-200 p-6 mt-6">
            {title && <p className="font-bold text-success mb-1">{title}</p>}
            <p className="text-sm opacity-70 mb-4">The website updates in about a minute. Announcements, ready to copy:</p>
            <div className="grid gap-6 lg:grid-cols-3">
                <div>
                    <div className="flex items-center justify-between mb-2"><h3 className="font-bold">WhatsApp (DE + EN)</h3><CopyButton text={wa} /></div>
                    <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{wa}</pre>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-2"><h3 className="font-bold">Instagram caption (EN)</h3><CopyButton text={ig} /></div>
                    <pre className="whitespace-pre-wrap text-sm bg-base-100 p-3 rounded-box">{ig}</pre>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold">Instagram image</h3>
                        <a className="btn btn-primary btn-sm" href={cardUrl(e, "en")} download={`${e.slug}.png`}>Download</a>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cardUrl(e, "en")} alt={`Card for ${e.title.en}`} className="rounded-box w-full max-w-xs" />
                </div>
            </div>
        </div>
    );
}

// Used for both adding (no `initial`) and editing (`initial` = the event).
export default function EventForm({
    action, lang, initial, submitLabel,
}: {
    action: (state: AddState, fd: FormData) => Promise<AddState>;
    lang: string;
    initial?: Event;
    submitLabel: string;
}) {
    const [state, formAction, pending] = useActionState<AddState, FormData>(action, {});
    const field = "input input-bordered w-full";
    const submit = (fd: FormData) => {
        fd.set("date", combineDateTime(String(fd.get("day")), String(fd.get("time"))));
        formAction(fd);
    };
    const checkTime = (el: HTMLInputElement) =>
        el.setCustomValidity(!el.value || parseTime(el.value) ? "" : "Enter a time from 00:00 to 23:59, e.g. 18:30.");
    return (
        <div>
            <form action={submit} className="grid gap-4 sm:grid-cols-2 max-w-4xl">
                <input type="hidden" name="lang" value={lang} />
                {initial && <input type="hidden" name="slug" value={initial.slug} />}
                <label className="flex flex-col gap-1">Title (Deutsch)<input name="titleDe" defaultValue={initial?.title.de} className={field} /></label>
                <label className="flex flex-col gap-1">Title (English)<input name="titleEn" defaultValue={initial?.title.en} className={field} /></label>
                <label className="flex flex-col gap-1">Description (Deutsch)<textarea name="descDe" rows={3} defaultValue={initial?.description.de} className="textarea textarea-bordered w-full" /></label>
                <label className="flex flex-col gap-1">Description (English)<textarea name="descEn" rows={3} defaultValue={initial?.description.en} className="textarea textarea-bordered w-full" /></label>
                <label className="flex flex-col gap-1">Location (Deutsch)<input name="locationDe" defaultValue={initial?.location.de} className={field} /></label>
                <label className="flex flex-col gap-1">Location (English)<input name="locationEn" defaultValue={initial?.location.en} className={field} /></label>
                <label className="flex flex-col gap-1">Google Maps link (optional)<input type="url" name="mapUrl" placeholder="https://maps.app.goo.gl/…" defaultValue={initial?.mapUrl} className={field} /></label>
                <div className="flex gap-4">
                    <label className="flex flex-col gap-1 flex-1">Date<input type="date" name="day" required defaultValue={initial?.date.slice(0, 10)} className={field} /></label>
                    <label className="flex flex-col gap-1 w-28">Time (24h)
                        <input
                            name="time" required inputMode="numeric" autoComplete="off" placeholder="18:30" maxLength={5}
                            defaultValue={initial?.date.slice(11, 16)} className={field}
                            onChange={e => checkTime(e.currentTarget)}
                            onBlur={e => { e.currentTarget.value = parseTime(e.currentTarget.value) ?? e.currentTarget.value; }}
                        />
                    </label>
                </div>
                <label className="flex flex-col gap-1">Type
                    <select name="template" className="select select-bordered w-full" defaultValue={initial?.template ?? "default"}>
                        <option value="default">Event</option><option value="social">Social</option><option value="workshop">Workshop</option>
                    </select>
                </label>
                <label className="flex flex-col gap-1 sm:col-span-2">Signup link (optional)<input name="signup" type="url" defaultValue={initial?.signup} className={field} /></label>
                {initial && (
                    <label className="flex items-center gap-2 sm:col-span-2">
                        <input type="checkbox" name="draft" defaultChecked={initial.draft} className="checkbox" />
                        Hidden from the website (draft)
                    </label>
                )}
                <p className="text-sm opacity-70 sm:col-span-2">Fill in just one language and it is used for both.</p>
                {state.error && <p className="text-error sm:col-span-2">{state.error}</p>}
                <button className="btn btn-primary sm:col-span-2 sm:w-fit" disabled={pending}>{pending ? "Saving…" : submitLabel}</button>
            </form>
            {state.event && <Announcements event={state.event} title={`✓ Saved: ${state.event.title[lang === "en" ? "en" : "de"]}`} />}
        </div>
    );
}
