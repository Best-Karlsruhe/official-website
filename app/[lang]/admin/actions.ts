"use server";

import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordOk, startSession } from "@/lib/auth";
import { parseEventInput } from "@/lib/eventInput";
import { addEventToRepo } from "@/lib/github";
import { isLang, defaultLocale } from "@/lib/i18n";
import type { Event } from "@/data/events";

export type LoginState = { error?: string };
export type AddState = { error?: string; event?: Event };

const langOf = (fd: FormData) => { const l = String(fd.get("lang")); return isLang(l) ? l : defaultLocale; };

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
    const { event, errors } = parseEventInput(k => String(fd.get(k) ?? ""));
    if (!event) return { error: errors.join(" ") };
    try {
        return { event: await addEventToRepo(event) };
    } catch (e) {
        console.error("[admin] addEvent failed", e);
        return { error: e instanceof Error ? e.message : "Saving failed." };
    }
}
