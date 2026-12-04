import Link from "next/link";
import Image from "next/image";
import Photo from "@/lib/Photo";

const pillars = [
  {
    title: "Learn",
    text: "Courses and workshops that go beyond the lecture hall: technical topics, soft skills and an international perspective.",
  },
  {
    title: "Connect",
    text: "Meet students from across Europe through BEST's network of local groups and international events.",
  },
  {
    title: "Experience",
    text: "Hackathons, game nights, hikes, Christmas markets and more: student life in Karlsruhe, together.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative h-[100dvh] w-full">
        <div className="absolute inset-0 bg-[linear-gradient(257deg,hsla(18,84%,90%,0.35)_-32.4%,rgba(255,165,129,0.35)_-3.42%,rgba(255,73,0,0.35)_23.87%,rgba(255,140,160,0.35)_50.46%,rgba(255,120,170,0.35)_79.15%,rgba(249,57,166,0.35)_103.64%)]" />
        <div className="relative px-10 w-full h-full flex flex-col items-center justify-center">
          <div className="flex flex-col gap-8 w-full max-w-[150ch]">
            <Image src="/best_ka_logo_transparent.webp" alt="BEST Karlsruhe logo" width={160} height={160} priority className="w-28 h-auto" />
            <h1 className="2xl:text-8xl text-6xl font-bold">OG BEST Karlsruhe</h1>
            <p className="2xl:text-4xl text-2xl max-w-[40ch]">
              A student club for technology, friendship and Europe.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/events" className="btn btn-primary btn-lg">See our events</Link>
              <Link href="/best" className="btn btn-lg">What is BEST?</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto">
          <h2 className="text-4xl font-bold mb-10">What we do</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map(p => (
              <div key={p.title} className="card bg-base-300 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-2xl">{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto grid gap-4 grid-cols-2 md:grid-cols-4 auto-rows-[12rem]">
          <Photo alt="Group photo of BEST Karlsruhe members" label="Group photo" className="col-span-2 row-span-2" />
          <Photo alt="Members at an event" label="Event photo" />
          <Photo alt="Members at an event" label="Event photo" />
          <Photo alt="Members on a trip" label="Trip photo" className="col-span-2" />
        </div>
      </section>

      <section className="px-10 mt-24">
        <div className="max-w-[150ch] mx-auto rounded-box bg-primary text-primary-content p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold">Want to join us?</h2>
            <p className="mt-2">Everyone studying in Karlsruhe is welcome. Get in touch and come to our next meetup.</p>
          </div>
          <Link href="/contact" className="btn btn-lg">Contact us</Link>
        </div>
      </section>
    </div>
  );
}
