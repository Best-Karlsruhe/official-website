import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/links";
import { getDict, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return { title: `${getDict(lang).contact.title} | BEST Karlsruhe` };
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = getDict(lang).contact;
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-8">{d.title}</h1>
      <p className="text-lg max-w-[70ch]">{d.text}</p>
      {/* TODO: replace with the club's real address */}
      <p className="mt-6 text-lg">
        {d.email}: <span className="opacity-60">{d.tba}</span>
      </p>
      <h2 className="text-3xl font-bold mt-10 mb-4">{d.social}</h2>
      <div className="flex gap-3 flex-wrap">
        <a className="btn btn-primary" href={INSTAGRAM_URL}>{d.instagram} @best_karlsruhe</a>
        {/* TODO: add the WhatsApp community invite link (lib/links.ts) */}
        {WHATSAPP_URL && <a className="btn" href={WHATSAPP_URL}>{d.whatsapp}</a>}
      </div>
    </main>
  );
}
