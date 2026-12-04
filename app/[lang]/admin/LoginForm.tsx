"use client";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export default function LoginForm({ lang }: { lang: string }) {
    const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
    return (
        <form action={action} className="flex flex-col gap-3 max-w-sm">
            <input type="hidden" name="lang" value={lang} />
            <input type="password" name="password" placeholder="Club password" required autoFocus className="input input-bordered w-full" />
            {state.error && <p className="text-error text-sm">{state.error}</p>}
            <button className="btn btn-primary" disabled={pending}>{pending ? "…" : "Log in"}</button>
        </form>
    );
}
