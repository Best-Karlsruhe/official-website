import Image from "next/image";
import Photo from "@/lib/Photo";
import { formatDate, formatTime, past, upcoming } from "@/lib/events";
import { getDict, type Lang } from "@/lib/i18n";
import type { Event } from "@/data/events";

export const dynamic = "force-dynamic"; // upcoming/past depends on today's date

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return { title: `${getDict(lang).events.title} | BEST Karlsruhe` };
}

const GRADIENT = "bg-linear-to-br from-[#006b5e] via-[#009682] to-[#1b7a99]";

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />
  </svg>
);

function DateBadge({ e, lang }: { e: Event; lang: Lang }) {
  const d = new Date(e.date);
  const locale = lang === "de" ? "de-DE" : "en-GB";
  return (
    <div className="rounded-box bg-base-100 px-4 py-2 text-center shadow-md min-w-16">
      <div className="text-3xl font-extrabold leading-none">{d.getDate()}</div>
      <div className="mt-1 text-xs font-bold uppercase tracking-widest text-primary">
        {d.toLocaleDateString(locale, { month: "short" }).replace(".", "")}
      </div>
    </div>
  );
}

function Card({ e, lang, featured = false, isPast = false }: { e: Event; lang: Lang; featured?: boolean; isPast?: boolean }) {
  const d = getDict(lang).events;
  return (
    <article
      className={`group card bg-base-300 overflow-hidden shadow-sm transition-shadow hover:shadow-lg ${isPast ? "opacity-75" : ""} ${featured ? "lg:col-span-full lg:grid lg:grid-cols-2" : ""}`}
    >
      <div className={`relative ${featured ? "h-56 lg:h-full lg:min-h-80" : "h-44"}`}>
        {e.image ? (
          <Photo src={e.image} alt={e.title[lang]} className="rounded-none" />
        ) : (
          <div className={`h-full w-full ${GRADIENT} flex items-end justify-end p-5`}><Image src="/best_ka_logo_white.webp" alt="" width={1379} height={515} className="w-28 sm:w-36 h-auto opacity-90" /></div>
        )}
        <div className="absolute left-4 top-4"><DateBadge e={e} lang={lang} /></div>
        <span className="badge badge-neutral absolute right-4 top-4 font-semibold">{d.types[e.template ?? "default"]}</span>
      </div>

      <div className={`card-body gap-4 ${featured ? "lg:p-10" : ""}`}>
        {featured && <p className="text-sm font-bold uppercase tracking-widest text-primary">{d.next}</p>}
        <h3 className={`font-extrabold leading-tight tracking-tight ${featured ? "text-4xl lg:text-5xl" : "text-2xl"}`}>{e.title[lang]}</h3>
        <ul className="space-y-2 text-sm md:text-base">
          <li className="flex items-center gap-2"><ClockIcon />{formatDate(e, lang)}, {formatTime(e, lang)}</li>
          <li className="flex items-center gap-2"><PinIcon />{e.mapUrl ? <a href={e.mapUrl} target="_blank" rel="noopener noreferrer" className="link link-hover">{e.location[lang]} ↗</a> : e.location[lang]}</li>
        </ul>
        <p className={`opacity-80 ${featured ? "text-lg" : ""}`}>{e.description[lang]}</p>
        {e.signup && (
          <div className="card-actions mt-auto pt-2">
            <a className="btn btn-primary" href={e.signup}>{d.signup}</a>
          </div>
        )}
      </div>
    </article>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = getDict(lang).events;
  const up = upcoming();
  const old = past();
  return (
    <main className="px-5 sm:px-10 pt-28 sm:pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-5xl sm:text-6xl font-bold mb-10">{d.title}</h1>
      <h2 className="text-3xl font-bold mb-6">{d.upcoming}</h2>
      {up.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {up.map((e, i) => <Card key={e.slug} e={e} lang={lang} featured={i === 0} />)}
        </div>
      ) : (
        <p className="opacity-70">{d.none}</p>
      )}
      {old.length > 0 && (
        <>
          <h2 className="text-3xl font-bold mt-16 mb-6">{d.past}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {old.map(e => <Card key={e.slug} e={e} lang={lang} isPast />)}
          </div>
        </>
      )}
    </main>
  );
}
