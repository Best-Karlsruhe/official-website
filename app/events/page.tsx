import Photo from "@/lib/Photo";
import { formatDate, formatTime, past, upcoming } from "@/lib/events";
import type { Event } from "@/data/events";

export const metadata = { title: "Events | BEST Karlsruhe" };
export const dynamic = "force-dynamic"; // upcoming/past depends on today's date

function Card({ e }: { e: Event }) {
  return (
    <div className="card bg-base-300 shadow-sm overflow-hidden">
      <div className="h-48 p-3"><Photo src={e.image} alt={e.title} label={e.title} className="bg-base-200" /></div>
      <div className="card-body pt-2">
        <h3 className="card-title">{e.title}</h3>
        <p className="text-sm opacity-70">{formatDate(e)}, {formatTime(e)} · {e.location}</p>
        <p>{e.description}</p>
        {e.signup && <a className="btn btn-primary btn-sm self-start" href={e.signup}>Sign up</a>}
      </div>
    </div>
  );
}

export default function Page() {
  const up = upcoming();
  const old = past();
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-10">Events</h1>
      <h2 className="text-3xl font-bold mb-6">Upcoming</h2>
      {up.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{up.map(e => <Card key={e.slug} e={e} />)}</div>
      ) : (
        <p className="opacity-70">No events scheduled right now. Follow us on Instagram or join our WhatsApp community to hear first.</p>
      )}
      {old.length > 0 && (
        <>
          <h2 className="text-3xl font-bold mt-16 mb-6">Past events</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{old.map(e => <Card key={e.slug} e={e} />)}</div>
        </>
      )}
    </main>
  );
}
