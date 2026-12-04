export const locales = ["de", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLocale: Lang = "de";
export const isLang = (s: string): s is Lang => (locales as readonly string[]).includes(s);

const de = {
    meta: { description: "BEST Karlsruhe: Wir verbinden KIT-Studierende mit Europa, Technik und untereinander." },
    nav: { home: "Start", about: "Über BEST", events: "Events", contact: "Kontakt" },
    footer: { tagline: "Board of European Students of Technology" },
    home: {
        tagline: "Wir verbinden KIT-Studierende mit Europa, Technik und untereinander.",
        stats: [
            { value: "29", label: "Länder" },
            { value: "79", label: "Technische Universitäten" },
            { value: "3300+", label: "Studierende" },
        ],
        statsTitle: "BEST, das Board of European Students of Technology",
        seeEvents: "Unsere Events",
        whatIsBest: "Was ist BEST?",
        whatWeDo: "Was wir machen",
        pillars: [
            { title: "Reisen & Lernen", text: "Ein- bis zweiwöchige Technik-Kurse und kultureller Austausch an Partneruniversitäten in ganz Europa." },
            { title: "Technik & Wettbewerbe", text: "Hackathons, Engineering-Challenges und praktische Workshops." },
            { title: "Karriere & Netzwerk", text: "Firmenevents und Freundschaften fürs Leben in ganz Europa." },
        ],
        photoGroup: "Gruppenfoto", photoEvent: "Eventfoto", photoTrip: "Ausflugsfoto",
        joinTitle: "Lust mitzumachen?",
        joinText: "Im Frühjahr 2027 begrüßen wir neue Studierende und veranstalten unseren ersten lokalen Hackathon. Folge uns auf Instagram oder schreib uns, um in die WhatsApp-Community zu kommen.",
        contactUs: "Kontakt aufnehmen",
    },
    about: {
        title: "Über BEST",
        p1: "BEST, das Board of European Students of Technology, ist eine Studierendenorganisation mit 79 technischen Universitäten in 29 Ländern und über 3300 Studierenden. Die lokalen Gruppen organisieren Kurse, Wettbewerbe, Firmenevents und Austausch.",
        p2: "BEST Karlsruhe wurde im Juli 2025 gegründet und ist eine der neuesten Studierendeninitiativen am KIT. Rund 20 aktive Studierende, ein Vorstand mit 6 Mitgliedern und 13 aktive Organisator:innen, machen Campus-Events am KIT sowie Workshops und Hackathons in ganz Europa.",
        valuesTitle: "Unsere Werte",
        values: ["Offen für alle Studierenden, egal was du studierst", "Lokal und international: Campus-Events am KIT und Austausch in ganz Europa", "Learning by doing, mit viel Spaß dabei"],
        photoTeam: "Teamfoto",
    },
    events: {
        title: "Events", upcoming: "Kommende Events", past: "Vergangene Events",
        none: "Aktuell sind keine Events geplant. Folge uns auf Instagram oder schreib uns, um in unsere WhatsApp-Community zu kommen und als Erste:r Bescheid zu wissen.",
        signup: "Anmelden",
        types: { default: "Event", social: "Social", workshop: "Workshop" },
        next: "Als Nächstes",
    },
    contact: {
        title: "Kontakt",
        text: "Interesse mitzumachen, zu kooperieren oder einfach neugierig? Schreib uns.",
        email: "E-Mail",
        social: "Folge uns oder tritt der Community bei",
        instagram: "Instagram",
        whatsappHint: "Du willst in unsere WhatsApp-Community? Schreib uns eine E-Mail oder sprich uns bei einem Event an, dann bekommst du den Einladungslink.",
    },
    notFound: { title: "Seite nicht gefunden", back: "Zur Startseite" },
};

const en: typeof de = {
    meta: { description: "BEST Karlsruhe: connecting KIT students with Europe, tech and each other." },
    nav: { home: "Home", about: "About BEST", events: "Events", contact: "Contact" },
    footer: { tagline: "Board of European Students of Technology" },
    home: {
        tagline: "Connecting KIT students with Europe, tech and each other.",
        stats: [
            { value: "29", label: "Countries" },
            { value: "79", label: "Technical universities" },
            { value: "3300+", label: "Students" },
        ],
        statsTitle: "BEST, the Board of European Students of Technology",
        seeEvents: "See our events",
        whatIsBest: "What is BEST?",
        whatWeDo: "What we do",
        pillars: [
            { title: "Travel & Learn", text: "One to two week tech courses and cultural exchanges at partner universities across Europe." },
            { title: "Tech & Competitions", text: "Hackathons, engineering challenges and hands-on workshops." },
            { title: "Career & Network", text: "Company events and lifelong friends across Europe." },
        ],
        photoGroup: "Group photo", photoEvent: "Event photo", photoTrip: "Trip photo",
        joinTitle: "Want to join us?",
        joinText: "In spring 2027 we welcome new students and host our first local hackathon. Follow us on Instagram or write to us to get into the WhatsApp community.",
        contactUs: "Contact us",
    },
    about: {
        title: "About BEST",
        p1: "BEST, the Board of European Students of Technology, is a student organisation spanning 79 technical universities in 29 countries with over 3,300 students. Its local groups organise courses, competitions, company events and exchange.",
        p2: "BEST Karlsruhe was founded in July 2025 and is one of the newest student initiatives at KIT. About 20 active students, a board of 6 and 13 active organisers, run campus events at KIT plus workshops and hackathons across Europe.",
        valuesTitle: "Our values",
        values: ["Open to all students, whatever you study", "Local and international: campus events at KIT and exchange across Europe", "Learning by doing, with a lot of fun on the way"],
        photoTeam: "Team photo",
    },
    events: {
        title: "Events", upcoming: "Upcoming", past: "Past events",
        none: "No events scheduled right now. Follow us on Instagram or write to us to join our WhatsApp community and hear first.",
        signup: "Sign up",
        types: { default: "Event", social: "Social", workshop: "Workshop" },
        next: "Up next",
    },
    contact: {
        title: "Contact",
        text: "Interested in joining, partnering with us or just curious? Write to us.",
        email: "Email",
        social: "Follow us or join the community",
        instagram: "Instagram",
        whatsappHint: "Want to join our WhatsApp community? Send us an email or talk to us at an event and we will give you the invite link.",
    },
    notFound: { title: "Page not found", back: "Back to home" },
};

export const dictionaries = { de, en };
export const getDict = (lang: Lang) => dictionaries[lang];
