import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLang, locales, type Lang } from "@/lib/i18n";

function preferred(req: NextRequest): Lang {
    const header = req.headers.get("accept-language") ?? "";
    for (const part of header.split(",")) {
        const code = part.trim().slice(0, 2).toLowerCase();
        if (isLang(code)) return code;
    }
    return defaultLocale;
}

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    if (locales.some(l => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
    const url = req.nextUrl.clone();
    url.pathname = `/${preferred(req)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
