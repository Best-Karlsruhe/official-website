import Link from "next/link";
import Image from "next/image";
import Photo from "@/lib/Photo";
import { getDict, type Lang } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = getDict(lang).home;
  return (
    <div>
      <section className="relative h-[100dvh] w-full">
        <div className="absolute inset-0 bg-[linear-gradient(257deg,hsla(18,84%,90%,0.35)_-32.4%,rgba(255,165,129,0.35)_-3.42%,rgba(255,73,0,0.35)_23.87%,rgba(255,140,160,0.35)_50.46%,rgba(255,120,170,0.35)_79.15%,rgba(249,57,166,0.35)_103.64%)]" />
        <div className="relative px-10 w-full h-full flex flex-col items-center justify-center">
          <div className="flex flex-col gap-8 w-full max-w-[150ch]">
            <Image src="/best_ka_logo_transparent.webp" alt="BEST Karlsruhe logo" width={160} height={160} priority className="w-28 h-auto" />
            <h1 className="2xl:text-8xl text-6xl font-bold">OG BEST Karlsruhe</h1>
            <p className="2xl:text-4xl text-2xl max-w-[40ch]">{d.tagline}</p>
            <div className="flex gap-3 flex-wrap">
              <Link href={`/${lang}/events`} className="btn btn-primary btn-lg">{d.seeEvents}</Link>
              <Link href={`/${lang}/best`} className="btn btn-lg">{d.whatIsBest}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto">
          <h2 className="text-4xl font-bold mb-10">{d.statsTitle}</h2>
          <div className="grid grid-cols-3 gap-4 text-center mb-16">
            {d.stats.map(st => (
              <div key={st.label}>
                <p className="text-5xl md:text-7xl font-bold text-primary">{st.value}</p>
                <p className="mt-2 text-sm md:text-xl">{st.label}</p>
              </div>
            ))}
          </div>
          <h2 className="text-4xl font-bold mb-10">{d.whatWeDo}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {d.pillars.map(p => (
              <div key={p.title} className="card bg-base-300 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-2xl">{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto grid gap-4 grid-cols-2 md:grid-cols-4 auto-rows-[12rem]">
          <Photo alt={d.photoGroup} label={d.photoGroup} className="col-span-2 row-span-2" />
          <Photo alt={d.photoEvent} label={d.photoEvent} />
          <Photo alt={d.photoEvent} label={d.photoEvent} />
          <Photo alt={d.photoTrip} label={d.photoTrip} className="col-span-2" />
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto rounded-box bg-primary text-primary-content p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold">{d.joinTitle}</h2>
            <p className="mt-2">{d.joinText}</p>
          </div>
          <Link href={`/${lang}/contact`} className="btn btn-lg">{d.contactUs}</Link>
        </div>
      </section>
    </div>
  );
}
