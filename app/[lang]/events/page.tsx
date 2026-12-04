import Photo from "@/lib/Photo";
import { formatDate, formatTime, past, upcoming } from "@/lib/events";
import { getDict, type Lang } from "@/lib/i18n";
import type { Event } from "@/data/events";

export const dynamic = "force-dynamic"; // upcoming/past depends on today's date

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return { title: `${getDict(lang).events.title} | BEST Karlsruhe` };
}

function Card({ e, lang }: { e: Event; lang: Lang }) {
  return (
    <div className="card bg-base-300 shadow-sm overflow-hidden">
      <div className="h-48 p-3"><Photo src={e.image} alt={e.title[lang]} label={e.title[lang]} className="bg-base-200" /></div>
      <div className="card-body pt-2">
        <h3 className="card-title">{e.title[lang]}</h3>
        <p className="text-sm opacity-70">{formatDate(e, lang)}, {formatTime(e, lang)} · {e.location}</p>
        <p>{e.description[lang]}</p>
        {e.signup && <a className="btn btn-primary btn-sm self-start" href={e.signup}>{getDict(lang).events.signup}</a>}
      </div>
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = getDict(lang).events;
  const up = upcoming();
  const old = past();
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-10">{d.title}</h1>
      <h2 className="text-3xl font-bold mb-6">{d.upcoming}</h2>
      {up.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{up.map(e => <Card key={e.slug} e={e} lang={lang} />)}</div>
      ) : (
        <p className="opacity-70">{d.none}</p>
      )}
      {old.length > 0 && (
        <>
          <h2 className="text-3xl font-bold mt-16 mb-6">{d.past}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{old.map(e => <Card key={e.slug} e={e} lang={lang} />)}</div>
        </>
      )}
    </main>
  );
}
