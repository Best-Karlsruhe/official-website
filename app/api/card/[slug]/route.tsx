import { ImageResponse } from "next/og";
import { findEvent, formatDate, formatTime } from "@/lib/events";
import { isAdmin } from "@/lib/auth";
import type { Event } from "@/data/events";

// 1080x1350 Instagram portrait card: /api/card/<slug>?lang=de
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const q = new URL(req.url).searchParams;
    let e: Event | undefined = findEvent(slug);
    // Admin-only: render from the URL so new/edited events show before the redeploy publishes them.
    if (q.get("ten") && q.get("d") && (await isAdmin())) {
        const loc = q.get("lde") || q.get("len") || "";
        e = {
            slug, date: q.get("d")!,
            location: { de: q.get("lde") || loc, en: q.get("len") || loc },
            title: { de: q.get("tde") || q.get("ten")!, en: q.get("ten")! },
            description: { de: "", en: "" },
        };
    }
    if (!e) return new Response("Not found", { status: 404 });
    const lang = q.get("lang") === "en" ? "en" : "de";

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%", height: "100%", display: "flex", flexDirection: "column",
                    justifyContent: "space-between", padding: 90, color: "white",
                    background: "linear-gradient(160deg, #006b5e 0%, #009682 55%, #1b7a99 100%)",
                }}
            >
                <div style={{ display: "flex", fontSize: 44, fontWeight: 700, opacity: 0.9 }}>BEST Karlsruhe</div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: 110, fontWeight: 800, lineHeight: 1.05 }}>{e.title[lang]}</div>
                    <div style={{ display: "flex", fontSize: 52, marginTop: 50 }}>{formatDate(e, lang)}</div>
                    <div style={{ display: "flex", fontSize: 52, marginTop: 10 }}>{formatTime(e, lang)}</div>
                    <div style={{ display: "flex", fontSize: 52, marginTop: 10 }}>{e.location[lang]}</div>
                </div>
                <div style={{ display: "flex", fontSize: 36, opacity: 0.85 }}>@best_karlsruhe</div>
            </div>
        ),
        { width: 1080, height: 1350 },
    );
}
