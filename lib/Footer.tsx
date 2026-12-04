import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-base-300 mt-24 py-10 px-10">
            <div className="max-w-[150ch] mx-auto flex flex-col sm:flex-row justify-between gap-6">
                <div>
                    <p className="font-bold text-lg">OG BEST Karlsruhe</p>
                    <p className="text-sm opacity-70">Board of European Students of Technology</p>
                </div>
                <ul className="flex gap-6 text-sm">
                    <li><Link className="link link-hover" href="/best">About BEST</Link></li>
                    <li><Link className="link link-hover" href="/events">Events</Link></li>
                    <li><Link className="link link-hover" href="/contact">Contact</Link></li>
                </ul>
            </div>
        </footer>
    );
}
