export const metadata = { title: "Contact | BEST Karlsruhe" };

export default function Page() {
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-8">Contact</h1>
      <p className="text-lg max-w-[70ch]">
        Interested in joining, partnering with us or just curious? Write to us.
      </p>
      {/* TODO: replace with the club's real address */}
      <p className="mt-6 text-lg">
        Email: <span className="opacity-60">to be added</span>
      </p>
    </main>
  );
}
