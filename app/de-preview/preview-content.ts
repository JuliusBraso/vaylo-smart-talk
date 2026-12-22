export const TOPIC_IDS = ["wohnen", "arbeit", "steuern", "gesundheit", "familie", "rente"] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export const TOPIC_HAS_EXAMPLE: Record<TopicId, boolean> = {
  wohnen: true,
  arbeit: false,
  steuern: false,
  gesundheit: false,
  familie: false,
  rente: false,
};

export const MUENCHEN_ANMELDUNG_CHECK = {
  ags: "09162000",
  registerName: "München, Landeshauptstadt",
  land: "Bayern",
  kreis: "München, Landeshauptstadt",
  checked: "2026-12-13",
  scope: "Personal visit of an adult registering their own first residence in the city of Munich. This is not Landkreis München and it is not an online registration for a first arrival from abroad.",
  service: {
    url: "https://stadt.muenchen.de/service/info/burgerburo-scheidplatz/1064398/",
    title: "Wohnsitzanmeldung - Bürgerbüro Scheidplatz – Landeshauptstadt München",
  },
  confirmation: {
    cityUrl: "https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet",
    finalUrl: "https://stadt.muenchen.de/dam/jcr:2c08134d-c663-452b-9eb5-3ce859ba5d37/Wohnungsgeberbestaetigung.pdf",
    redirects: 1,
    contentType: "application/pdf",
    title: "Wohnungsgeberbestätigung zur Vorlage bei der Meldebehörde",
  },
  representativeForm: {
    cityUrl: "https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/anmeldung_meldebehoerde",
    finalUrl: "https://stadt.muenchen.de/dam/jcr:15cee8cc-bd9a-46f0-9c4b-052766dc547f/Anmeldung_Meldeschein_20220622.pdf",
    redirects: 1,
    contentType: "application/pdf",
    title: "Meldeschein (Anmeldung bei der Meldebehörde) and Vollmacht zur Vorlage bei der Meldebehörde (Anmeldung)",
    when: "The service page lists this file when a representative files the registration.",
  },
  appointment: {
    url: "https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475/locations/102524",
    pageTitle: "Terminvereinbarung – Landeshauptstadt München",
    where: "The Termin vereinbaren button in the Kontakt section of Bürgerbüro Scheidplatz.",
  },
  family: {
    url: "https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/10225128/",
    title: "Wohnsitzanmeldung – Familie - Bürgerbüro Ruppertstraße – Landeshauptstadt München",
  },
  onlineLinkObserved: {
    url: "https://wohnsitzanmeldung.gov.de/",
    label: "Online anmelden",
    usedInPreview: false,
  },
} as const;

export type ServiceDocumentKey = "confirmation" | "registration" | "representative";
export type ServiceLinkKey = "appointment" | "family";

export type ServiceExample = {
  id: "berlin" | "weiltingen" | "muenchen" | "hamburg";
  href: string;
  links: readonly { key: ServiceLinkKey; href: string }[];
  documents: readonly { key: ServiceDocumentKey; href?: string }[];
  missingFile: boolean;
};

export const SERVICE_EXAMPLES: readonly ServiceExample[] = [
  {
    id: "berlin",
    href: "https://service.berlin.de/dienstleistung/120686/de_plain/",
    links: [],
    documents: [{ key: "confirmation" }, { key: "registration" }],
    missingFile: true,
  },
  {
    id: "weiltingen",
    href: "https://www.weiltingen.de/rathaus-service/buergerservice/dienstleistungen/365/wohnsitz-anmeldung",
    links: [],
    documents: [{ key: "confirmation" }, { key: "registration" }],
    missingFile: true,
  },
  {
    id: "muenchen",
    href: MUENCHEN_ANMELDUNG_CHECK.service.url,
    links: [
      { key: "appointment", href: MUENCHEN_ANMELDUNG_CHECK.appointment.url },
      { key: "family", href: MUENCHEN_ANMELDUNG_CHECK.family.url },
    ],
    documents: [
      { key: "confirmation", href: MUENCHEN_ANMELDUNG_CHECK.confirmation.finalUrl },
      { key: "registration" },
      { key: "representative", href: MUENCHEN_ANMELDUNG_CHECK.representativeForm.finalUrl },
    ],
    missingFile: false,
  },
  {
    id: "hamburg",
    href: "https://www.hamburg.de/service/info/111142065/n0/",
    links: [
      { key: "appointment", href: "https://driveport.de/termine/?MA=1" },
    ],
    documents: [
      { key: "confirmation", href: "https://fhh1.hamburg.de/Dibis/vordr/6700-25-barrierefrei.pdf" },
      { key: "registration", href: "https://fhh1.hamburg.de/Dibis/vordr/6700-13-barrierefrei_10-20.pdf" },
    ],
    missingFile: false,
  },
];

export type ServiceId = (typeof SERVICE_EXAMPLES)[number]["id"];

export const PLAN_IDS = ["month", "year"] as const;

export type PlanId = (typeof PLAN_IDS)[number];
