import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import NavBar from "@/lib/NavBar";
import Footer from "@/lib/Footer";
import { SITE_URL } from "@/lib/links";
import { getDict, isLang, locales } from "@/lib/i18n";

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  viewportFit: "cover"
}

export const generateStaticParams = () => locales.map(lang => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: "BEST Karlsruhe",
    description: getDict(lang).meta.description,
    alternates: { languages: { de: "/de", en: "/en" } },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className="bg-base-100">
      <body className="bg-base-100 min-h-dvh flex flex-col">
        <NavBar lang={lang} />
        <div className="flex-1">{children}</div>
        <Footer lang={lang} />
      </body>
    </html >
  );
}
