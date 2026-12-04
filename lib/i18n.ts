export const locales = ["de", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLocale: Lang = "de";
export const isLang = (s: string): s is Lang => (locales as readonly string[]).includes(s);

const de = {
    meta: { description: "BEST Karlsruhe: Studierendenverein für Technik, Freundschaft und Europa." },
    nav: { home: "Start", about: "Über BEST", events: "Events", contact: "Kontakt" },
    footer: { tagline: "Board of European Students of Technology" },
    home: {
        tagline: "Ein Studierendenverein für Technik, Freundschaft und Europa.",
        seeEvents: "Unsere Events",
        whatIsBest: "Was ist BEST?",
        whatWeDo: "Was wir machen",
        pillars: [
            { title: "Lernen", text: "Kurse und Workshops über den Hörsaal hinaus: technische Themen, Soft Skills und ein internationaler Blick." },
            { title: "Vernetzen", text: "Lerne Studierende aus ganz Europa kennen, über das Netzwerk der BEST-Gruppen und internationale Events." },
            { title: "Erleben", text: "Hackathons, Spieleabende, Wanderungen, Weihnachtsmarkt und mehr: Studierendenleben in Karlsruhe, gemeinsam." },
        ],
        photoGroup: "Gruppenfoto", photoEvent: "Eventfoto", photoTrip: "Ausflugsfoto",
        joinTitle: "Lust mitzumachen?",
        joinText: "Alle Studierenden in Karlsruhe sind willkommen. Melde dich und komm zu unserem nächsten Treffen.",
        contactUs: "Kontakt aufnehmen",
    },
    about: {
        title: "Über BEST",
        p1: "BEST, das Board of European Students of Technology, ist eine gemeinnützige Studierendenorganisation an technischen Universitäten in ganz Europa. Die lokalen Gruppen organisieren Kurse, Events und Austausch für Studierende.",
        p2: "OG BEST Karlsruhe ist die lokale Gruppe in Karlsruhe. Wir sind ein junges Team von Studierenden und bauen unsere Aktivitäten auf: von Social Events in der Stadt über einen Hackathon bis zu Kursen für Kommiliton:innen.",
        valuesTitle: "Unsere Werte",
        values: ["Offen für alle Studierenden, egal was du studierst", "International von Anfang an", "Learning by doing, mit viel Spaß dabei"],
        photoTeam: "Teamfoto",
    },
    events: {
        title: "Events", upcoming: "Kommende Events", past: "Vergangene Events",
        none: "Aktuell sind keine Events geplant. Folge uns auf Instagram oder tritt unserer WhatsApp-Community bei, um als Erste:r Bescheid zu wissen.",
        signup: "Anmelden",
    },
    contact: {
        title: "Kontakt",
        text: "Interesse mitzumachen, zu kooperieren oder einfach neugierig? Schreib uns.",
        email: "E-Mail", tba: "folgt",
    },
    notFound: { title: "Seite nicht gefunden", back: "Zur Startseite" },
};

const en: typeof de = {
    meta: { description: "BEST Karlsruhe: a student club for technology, friendship and Europe." },
    nav: { home: "Home", about: "About BEST", events: "Events", contact: "Contact" },
    footer: { tagline: "Board of European Students of Technology" },
    home: {
        tagline: "A student club for technology, friendship and Europe.",
        seeEvents: "See our events",
        whatIsBest: "What is BEST?",
        whatWeDo: "What we do",
        pillars: [
            { title: "Learn", text: "Courses and workshops that go beyond the lecture hall: technical topics, soft skills and an international perspective." },
            { title: "Connect", text: "Meet students from across Europe through BEST's network of local groups and international events." },
            { title: "Experience", text: "Hackathons, game nights, hikes, Christmas markets and more: student life in Karlsruhe, together." },
        ],
        photoGroup: "Group photo", photoEvent: "Event photo", photoTrip: "Trip photo",
        joinTitle: "Want to join us?",
        joinText: "Everyone studying in Karlsruhe is welcome. Get in touch and come to our next meetup.",
        contactUs: "Contact us",
    },
    about: {
        title: "About BEST",
        p1: "BEST, the Board of European Students of Technology, is a non-profit student organisation active at technical universities across Europe. Its local groups organise courses, events and exchange for students.",
        p2: "OG BEST Karlsruhe is the local group at Karlsruhe. We are a young team of students building up our activities: from social events in the city to a hackathon and courses for fellow students.",
        valuesTitle: "Our values",
        values: ["Open to all students, whatever you study", "International by default", "Learning by doing, with a lot of fun on the way"],
        photoTeam: "Team photo",
    },
    events: {
        title: "Events", upcoming: "Upcoming", past: "Past events",
        none: "No events scheduled right now. Follow us on Instagram or join our WhatsApp community to hear first.",
        signup: "Sign up",
    },
    contact: {
        title: "Contact",
        text: "Interested in joining, partnering with us or just curious? Write to us.",
        email: "Email", tba: "to be added",
    },
    notFound: { title: "Page not found", back: "Back to home" },
};

export const dictionaries = { de, en };
export const getDict = (lang: Lang) => dictionaries[lang];
