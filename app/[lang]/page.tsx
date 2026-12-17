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
        <div className="absolute inset-0 bg-[linear-gradient(257deg,hsla(170,50%,92%,0.5)_-32.4%,rgba(0,150,130,0.28)_23.87%,rgba(27,122,153,0.30)_62%,rgba(0,121,111,0.30)_103.64%)]" />
        <div className="relative px-5 sm:px-10 w-full h-full flex flex-col items-center justify-center">
          <div className="flex flex-col gap-8 w-full max-w-[150ch]">
            <h1>
              <Image src="/best_ka_logo.svg" alt="BEST Karlsruhe" width={372} height={192} unoptimized priority className="w-60 sm:w-80 lg:w-[26rem] 2xl:w-[32rem] h-auto" />
            </h1>
            <p className="2xl:text-4xl text-2xl max-w-[40ch]">{d.tagline}</p>
            <div className="flex gap-3 flex-wrap">
              <Link href={`/${lang}/events`} className="btn btn-primary btn-lg">{d.seeEvents}</Link>
              <Link href={`/${lang}/best`} className="btn btn-lg">{d.whatIsBest}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-10 mt-16 sm:mt-24">
        <div className="max-w-[150ch] mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10">{d.statsTitle}</h2>
          <div className="grid grid-cols-3 gap-4 text-center mb-16">
            {d.stats.map(st => (
              <div key={st.label}>
                <p className="text-4xl sm:text-5xl md:text-7xl font-bold text-primary">{st.value}</p>
                <p className="mt-2 text-xs sm:text-sm md:text-xl">{st.label}</p>
              </div>
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10">{d.whatWeDo}</h2>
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

      <section className="px-5 sm:px-10 mt-16 sm:mt-24">
        <div className="max-w-[150ch] mx-auto grid gap-4 grid-cols-2 md:grid-cols-4 auto-rows-[12rem]">
          <Photo alt={d.photoGroup} label={d.photoGroup} className="col-span-2 row-span-2" />
          <Photo alt={d.photoEvent} label={d.photoEvent} />
          <Photo alt={d.photoEvent} label={d.photoEvent} />
          <Photo alt={d.photoTrip} label={d.photoTrip} className="col-span-2" />
        </div>
      </section>

      <section className="px-5 sm:px-10 mt-16 sm:mt-24">
        <div className="max-w-[150ch] mx-auto rounded-box bg-primary text-primary-content p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <Image src="/best_ka_logo_white.svg" alt="" width={372} height={192} unoptimized className="w-24 h-auto mb-4" />
            <h2 className="text-3xl font-bold">{d.joinTitle}</h2>
            <p className="mt-2">{d.joinText}</p>
          </div>
          <Link href={`/${lang}/events`} className="btn btn-lg">{d.joinCta}</Link>
        </div>
      </section>
    </div>
  );
}
