import Photo from "@/lib/Photo";

export const metadata = { title: "About BEST | BEST Karlsruhe" };

export default function Page() {
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-8">About BEST</h1>
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div className="space-y-4 text-lg">
          <p>
            BEST, the Board of European Students of Technology, is a non-profit student
            organisation active at technical universities across Europe. Its local groups
            organise courses, events and exchange for students.
          </p>
          <p>
            OG BEST Karlsruhe is the local group at Karlsruhe. We are a young team of
            students building up our activities: from social events in the city to
            a hackathon and courses for fellow students.
          </p>
          <h2 className="text-3xl font-bold pt-4">Our values</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Open to all students, whatever you study</li>
            <li>International by default</li>
            <li>Learning by doing, with a lot of fun on the way</li>
          </ul>
        </div>
        <div className="h-80 md:h-96">
          <Photo alt="The BEST Karlsruhe team" label="Team photo" />
        </div>
      </div>
    </main>
  );
}
