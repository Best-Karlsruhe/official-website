"use client";
import { useActionState, useState } from "react";
import { formatDate, formatTime } from "@/lib/events";
import type { Lang } from "@/lib/i18n";
import type { Event } from "@/data/events";
import { deleteEvent, updateEvent, type DeleteState } from "./actions";
import EventForm, { Announcements } from "./EventForm";

// One published event in the admin: announcements, edit, delete.
export default function AdminEventCard({ event: e, lang }: { event: Event; lang: Lang }) {
    const [editing, setEditing] = useState(false);
    const [showTexts, setShowTexts] = useState(false);
    const [del, delAction, deleting] = useActionState<DeleteState, FormData>(deleteEvent, {});

    return (
        <section className="card bg-base-300 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h3 className="text-xl font-bold">{e.title[lang]}{e.draft && <span className="badge badge-warning ml-2 align-middle">draft</span>}</h3>
                    <p className="text-sm opacity-70">{formatDate(e, lang)}, {formatTime(e, lang)} · {e.location[lang]}</p>
                </div>
                <div className="flex gap-2">
                    <button type="button" className="btn btn-sm" onClick={() => setShowTexts(v => !v)}>{showTexts ? "Hide texts" : "Announcement"}</button>
                    <button type="button" className="btn btn-sm" onClick={() => setEditing(v => !v)}>{editing ? "Close" : "Edit"}</button>
                    <form
                        action={delAction}
                        onSubmit={ev => { if (!window.confirm(`Delete "${e.title[lang]}"? This cannot be undone from here.`)) ev.preventDefault(); }}
                    >
                        <input type="hidden" name="slug" value={e.slug} />
                        <input type="hidden" name="lang" value={lang} />
                        <button className="btn btn-sm btn-error btn-outline" disabled={deleting}>{deleting ? "…" : "Delete"}</button>
                    </form>
                </div>
            </div>
            {del.error && <p className="text-error mt-2">{del.error}</p>}
            {showTexts && <Announcements event={e} />}
            {editing && (
                <div className="mt-6">
                    <EventForm key={JSON.stringify(e)} action={updateEvent} lang={lang} initial={e} submitLabel="Save changes" />
                </div>
            )}
        </section>
    );
}
