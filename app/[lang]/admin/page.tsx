import { adminEnabled, isAdmin } from "@/lib/auth";
import type { Lang } from "@/lib/i18n";
import EventForm from "./EventForm";
import EventList from "./EventList";
import LoginForm from "./LoginForm";
import { addEvent, logout } from "./actions";

export const dynamic = "force-dynamic"; // per-user login state, never cache
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

// Internal page (not linked): add events and get ready-to-copy announcements.
export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
    const { lang } = await params;
    const admin = await isAdmin();

    return (
        <main className="px-5 sm:px-10 pt-28 sm:pt-32 max-w-[150ch] mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold mb-8">Admin</h1>
            {!adminEnabled() ? (
                <p>Admin is not configured (set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code>).</p>
            ) : !admin ? (
                <LoginForm lang={lang} />
            ) : (
                <>
                    <form action={logout} className="mb-8">
                        <input type="hidden" name="lang" value={lang} />
                        <button className="btn btn-sm">Log out</button>
                    </form>
                    <h2 className="text-3xl font-bold mb-4">Add event</h2>
                    <EventForm action={addEvent} lang={lang} submitLabel="Add event" />
                    <h2 className="text-3xl font-bold mt-16 mb-4">Events</h2>
                    <EventList lang={lang} />
                </>
            )}
        </main>
    );
}
