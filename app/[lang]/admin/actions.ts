"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordOk, startSession } from "@/lib/auth";
import { parseEventInput } from "@/lib/eventInput";
import { addEventToRepo, deleteEventFromRepo, updateEventInRepo } from "@/lib/github";
import { isLang, defaultLocale } from "@/lib/i18n";
import type { Event } from "@/data/events";

export type LoginState = { error?: string };
export type AddState = { error?: string; event?: Event };
export type DeleteState = { error?: string };

const langOf = (fd: FormData) => { const l = String(fd.get("lang")); return isLang(l) ? l : defaultLocale; };
const str = (fd: FormData) => (k: string) => String(fd.get(k) ?? "");
const message = (e: unknown) => (e instanceof Error ? e.message : "Saving failed.");

export async function login(_: LoginState, fd: FormData): Promise<LoginState> {
    if (!passwordOk(String(fd.get("password") ?? ""))) {
        await new Promise(r => setTimeout(r, 800)); // slow down guessing
        return { error: "Wrong password." };
    }
    await startSession();
    redirect(`/${langOf(fd)}/admin`);
}

export async function logout(fd: FormData) {
    await endSession();
    redirect(`/${langOf(fd)}/admin`);
}

export async function addEvent(_: AddState, fd: FormData): Promise<AddState> {
    if (!(await isAdmin())) return { error: "Not logged in." };
    const { event, errors } = parseEventInput(str(fd));
    if (!event) return { error: errors.join(" ") };
    try {
        const saved = await addEventToRepo(event);
        revalidatePath(`/${langOf(fd)}/admin`);
        return { event: saved };
    } catch (e) {
        console.error("[admin] addEvent failed", e);
        return { error: message(e) };
    }
}

export async function updateEvent(_: AddState, fd: FormData): Promise<AddState> {
    if (!(await isAdmin())) return { error: "Not logged in." };
    const slug = String(fd.get("slug") ?? "");
    if (!slug) return { error: "Missing event id." };
    const { event, errors } = parseEventInput(str(fd), slug);
    if (!event) return { error: errors.join(" ") };
    try {
        const saved = await updateEventInRepo(event);
        revalidatePath(`/${langOf(fd)}/admin`);
        return { event: saved };
    } catch (e) {
        console.error("[admin] updateEvent failed", e);
        return { error: message(e) };
    }
}

export async function deleteEvent(_: DeleteState, fd: FormData): Promise<DeleteState> {
    if (!(await isAdmin())) return { error: "Not logged in." };
    try {
        await deleteEventFromRepo(String(fd.get("slug") ?? ""));
        revalidatePath(`/${langOf(fd)}/admin`);
        return {};
    } catch (e) {
        console.error("[admin] deleteEvent failed", e);
        return { error: message(e) };
    }
}
