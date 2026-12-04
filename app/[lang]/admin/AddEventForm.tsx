"use client";
import { useActionState, useState } from "react";
import CopyButton from "@/lib/CopyButton";
import { cardUrl, instagramCaption, whatsappText } from "@/lib/events";
import type { Lang } from "@/lib/i18n";
import { addEvent, type AddState } from "./actions";

function Result({ state }: { state: AddState }) {
    const [lang, setLang] = useState<Lang>("de");
    const e = state.event!;
    const wa = whatsappText(e, lang), ig = instagramCaption(e, lang);
    return (
        <div className="card bg-base-300 p-6 mt-6">
            <p className="font-bold text-success mb-1">✓ Saved: {e.title[lang]}</p>
            <p className="text-sm opacity-70 mb-4">It appears on the website in about a minute. Copy your announcements now:</p>
            <div className="mb-4 flex gap-2">
                {(["de", "en"] as Lang[]).map(l => (
                    <button key={l} type="button" onClick={() => setLang(l)} className={`btn btn-sm ${lang === l ? "btn-primary" : ""}`}>{l.toUpperCase()}</button>
                ))}
            </div>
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
                        <a className="btn btn-primary btn-sm" href={cardUrl(e, lang)} download={`${e.slug}.png`}>Download</a>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cardUrl(e, lang)} alt={`Card for ${e.title[lang]}`} className="rounded-box w-full max-w-xs" />
                </div>
            </div>
        </div>
    );
}

export default function AddEventForm() {
    const [state, action, pending] = useActionState<AddState, FormData>(addEvent, {});
    const field = "input input-bordered w-full";
    return (
        <div>
            <form action={action} className="grid gap-4 sm:grid-cols-2 max-w-4xl">
                <label className="flex flex-col gap-1">Title (Deutsch)<input name="titleDe" className={field} /></label>
                <label className="flex flex-col gap-1">Title (English)<input name="titleEn" className={field} /></label>
                <label className="flex flex-col gap-1 sm:col-span-1">Description (Deutsch)<textarea name="descDe" rows={3} className="textarea textarea-bordered w-full" /></label>
                <label className="flex flex-col gap-1 sm:col-span-1">Description (English)<textarea name="descEn" rows={3} className="textarea textarea-bordered w-full" /></label>
                <label className="flex flex-col gap-1">Date and time<input type="datetime-local" name="date" required className={field} /></label>
                <label className="flex flex-col gap-1">Location<input name="location" required className={field} /></label>
                <label className="flex flex-col gap-1">Type
                    <select name="template" className="select select-bordered w-full" defaultValue="default">
                        <option value="default">Event</option><option value="social">Social</option><option value="workshop">Workshop</option>
                    </select>
                </label>
                <label className="flex flex-col gap-1">Signup link (optional)<input name="signup" type="url" className={field} /></label>
                <p className="text-sm opacity-70 sm:col-span-2">Fill in just one language and it is used for both.</p>
                {state.error && <p className="text-error sm:col-span-2">{state.error}</p>}
                <button className="btn btn-primary sm:col-span-2 sm:w-fit" disabled={pending}>{pending ? "Saving…" : "Add event"}</button>
            </form>
            {state.event && <Result state={state} />}
        </div>
    );
}
