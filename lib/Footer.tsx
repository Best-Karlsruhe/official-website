import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/lib/links";
import { getDict, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
    const d = getDict(lang);
    return (
        <footer className="bg-base-300 mt-16 sm:mt-24 py-10 px-5 sm:px-10">
            <div className="max-w-[150ch] mx-auto flex flex-col sm:flex-row justify-between gap-6">
                <div>
                    <Image src="/best_ka_logo.svg" alt="BEST Karlsruhe" width={372} height={192} unoptimized className="h-16 w-auto mb-2" />
                    <p className="text-sm opacity-70">{d.footer.tagline}</p>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <li><Link className="link link-hover" href={`/${lang}/best`}>{d.nav.about}</Link></li>
                    <li><Link className="link link-hover" href={`/${lang}/events`}>{d.nav.events}</Link></li>
                    <li><Link className="link link-hover" href={`/${lang}/contact`}>{d.nav.contact}</Link></li>
                    <li><a className="link link-hover" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                    <li><a className="link link-hover" href={INSTAGRAM_URL}>Instagram</a></li>
                </ul>
            </div>
        </footer>
    );
}
