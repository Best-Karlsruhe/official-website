import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "best_admin";
const MAX_AGE_S = 60 * 60 * 24 * 7;

export const adminEnabled = () => !!process.env.ADMIN_PASSWORD && !!process.env.SESSION_SECRET;

const sha = (s: string) => createHash("sha256").update(s).digest();
const sign = (v: string) => createHmac("sha256", process.env.SESSION_SECRET ?? "").update(v).digest("hex");

// Hash both sides first so comparison time does not depend on length or content.
export const passwordOk = (input: string) =>
    adminEnabled() && timingSafeEqual(sha(input), sha(process.env.ADMIN_PASSWORD ?? ""));

export async function startSession() {
    const exp = String(Date.now() + MAX_AGE_S * 1000);
    (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
        httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: MAX_AGE_S,
    });
}

export const endSession = async () => (await cookies()).delete(COOKIE);

export async function isAdmin(): Promise<boolean> {
    if (!adminEnabled()) return false;
    const raw = (await cookies()).get(COOKIE)?.value;
    if (!raw) return false;
    const [exp, sig] = raw.split(".");
    if (!exp || !sig || Number(exp) < Date.now()) return false;
    const want = Buffer.from(sign(exp)), got = Buffer.from(sig);
    return want.length === got.length && timingSafeEqual(want, got);
}
