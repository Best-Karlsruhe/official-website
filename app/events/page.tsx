import Photo from "@/lib/Photo";

export const metadata = { title: "Events | BEST Karlsruhe" };

const events = [
  { title: "Game nights", text: "Board games and good company, a relaxed way to meet the club." },
  { title: "Hikes and trips", text: "Lake days, picnics, climbing park and night hikes around Karlsruhe." },
  { title: "Christmas market and carols", text: "Mulled wine, waffles and singing together in winter." },
  { title: "Skating and laser tag", text: "Active evenings out with the group." },
  { title: "Barbecues", text: "Grilling outdoors when the weather allows." },
  { title: "Hackathon", text: "A team event for students who like building things. Details to follow." },
];

export default function Page() {
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-4">Events</h1>
      <p className="text-lg mb-10 max-w-[70ch]">
        A taste of what we do. Dates for upcoming events will be announced here.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map(e => (
          <div key={e.title} className="card bg-base-300 shadow-sm overflow-hidden">
            <div className="h-48 p-3"><Photo alt={e.title} label={e.title} className="bg-base-200" /></div>
            <div className="card-body pt-2">
              <h2 className="card-title">{e.title}</h2>
              <p>{e.text}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
