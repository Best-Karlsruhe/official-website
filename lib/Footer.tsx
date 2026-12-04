import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/links";
import { getDict, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
    const d = getDict(lang);
    return (
        <footer className="bg-base-300 mt-24 py-10 px-10">
            <div className="max-w-[150ch] mx-auto flex flex-col sm:flex-row justify-between gap-6">
                <div>
                    <p className="font-bold text-lg">OG BEST Karlsruhe</p>
                    <p className="text-sm opacity-70">{d.footer.tagline}</p>
                </div>
                <ul className="flex gap-6 text-sm">
                    <li><Link className="link link-hover" href={`/${lang}/best`}>{d.nav.about}</Link></li>
                    <li><Link className="link link-hover" href={`/${lang}/events`}>{d.nav.events}</Link></li>
                    <li><Link className="link link-hover" href={`/${lang}/contact`}>{d.nav.contact}</Link></li>
                    <li><a className="link link-hover" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                    <li><a className="link link-hover" href={INSTAGRAM_URL}>Instagram</a></li>
                    {WHATSAPP_URL && <li><a className="link link-hover" href={WHATSAPP_URL}>WhatsApp</a></li>}
                </ul>
            </div>
        </footer>
    );
}
