import Photo from "@/lib/Photo";
import { getDict, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return { title: `${getDict(lang).about.title} | BEST Karlsruhe` };
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = getDict(lang).about;
  return (
    <main className="px-5 sm:px-10 pt-28 sm:pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-5xl sm:text-6xl font-bold mb-8">{d.title}</h1>
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div className="space-y-4 text-lg">
          <p>{d.p1}</p>
          <p>{d.p2}</p>
          <h2 className="text-3xl font-bold pt-4">{d.valuesTitle}</h2>
          <ul className="list-disc pl-6 space-y-1">
            {d.values.map(v => <li key={v}>{v}</li>)}
          </ul>
        </div>
        <div className="h-80 md:h-96">
          <Photo alt={d.photoTeam} label={d.photoTeam} />
        </div>
      </div>
    </main>
  );
}
