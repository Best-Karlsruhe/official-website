'use client'

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";

export default function NavBar({ lang }: { lang: Lang }) {
    const d = getDict(lang).nav;
    const navBarLinks = [
        { title: d.home, link: `/${lang}`, key: 0 },
        { title: d.about, link: `/${lang}/best`, key: 1 },
        { title: d.events, link: `/${lang}/events`, key: 2 },
    ];
    const pathname = usePathname();
    const otherLang: Lang = lang === "de" ? "en" : "de";
    const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${otherLang}`);

    // The menu counts as open only on the page it was opened on, so navigating closes it.
    const [openAt, setOpenAt] = useState<string | null>(null);
    const menuRef = useRef<HTMLUListElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const menuShown = openAt === pathname;

    const baseAnimationDuration = 100;

    const toggleMenu = () => setOpenAt(prev => (prev === pathname ? null : pathname));

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                menuButtonRef.current &&
                !menuButtonRef.current.contains(event.target as Node)
            ) {
                setOpenAt(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const [maxHeight, setMaxHeight] = useState(0);
    useEffect(() => {
        if (menuRef.current) {
            setMaxHeight(menuRef.current.scrollHeight);
        }
    }, [menuShown]);

    return (
        <div>
            <div className="transition-all ease-in-out duration-100 shadow-sm bg-base-300 p-2 lg:p-3 z-20 fixed rounded-4xl top-3 inset-x-3 lg:top-4 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:w-max">
                <div className="navbar p-0 min-h-0 w-full justify-between lg:justify-center-safe lg:space-x-2">
                    <div className="navbar-start w-auto">
                        <div className="dropdown">
                            <button
                                ref={menuButtonRef}
                                onClick={toggleMenu}
                                className="btn btn-ghost px-3 lg:hidden"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                                </svg>
                            </button>
                            <Link href={`/${lang}`} className="btn btn-ghost px-2 sm:px-4 text-lg sm:text-xl"><Image src="/best_ka_logo_blue.webp" alt="BEST Karlsruhe" width={1379} height={515} className="h-7 sm:h-8 w-auto" priority /></Link>
                        </div>
                    </div>

                    <div className="navbar-center w-auto hidden lg:flex max-h-min p-0">
                        <ul className="menu menu-horizontal p-0 space-x-1">
                            {navBarLinks.map(link => (
                                <li key={link.key}>
                                    <Link href={link.link}>{link.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="navbar-end w-auto gap-1">
                        <Link href={switchHref} className="btn btn-ghost px-3" hrefLang={otherLang} aria-label={otherLang === "en" ? "English" : "Deutsch"}>{otherLang.toUpperCase()}</Link>
                        <Link href={`/${lang}/contact`} className="btn btn-primary">{d.contact}</Link>
                    </div>
                </div>

                <ul
                    ref={menuRef}
                    className="overflow-hidden flex flex-col items-center space-y-2 lg:hidden"
                    style={{
                        maxHeight: menuShown ? `${maxHeight}px` : "0px",
                        transition: `max-height ${baseAnimationDuration}ms ease-in-out`,
                    }}
                >
                    {navBarLinks.map((link, index) => (
                        <li
                            key={link.key}
                            className="w-full"
                            style={{
                                opacity: menuShown ? 1 : 0,
                                transition: `opacity ${baseAnimationDuration}ms ease-in-out`,
                                transitionDelay: menuShown ? `${index * baseAnimationDuration}ms` : "0ms",
                            }}
                        >
                            <Link
                                href={link.link}
                                className="btn h-12 w-full btn-ghost"
                                onClick={() => setOpenAt(null)}
                            >
                                {link.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
