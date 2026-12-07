// Upravte údaje, fotografie a odkazy pre svoju svadbu.
window.wedding = {
  firstName: "Janka",
  secondName: "Šimon",
  placeSummary: "Sverepec a Nimnica",
  timeZone: "Europe/Bratislava",
  // Pripojte časový posun platný v deň svadby (+02:00 v lete, +01:00 v zime).
  startsAt: "2027-06-19T00:00:00+02:00",
  endsAt: "2027-06-20T00:00:00+02:00",
  allDay: true,
  replyDeadline: "",
  ceremony: {
    time: "", // Po potvrdení zadajte napríklad "15:00".
    name: "Kostol Najsvätejšej Trojice",
    location: "Sverepec, 017 01",
    mapQuery: "Kostol Najsvätejšej Trojice, Sverepec"
  },
  reception: {
    time: "", // Po potvrdení zadajte napríklad "17:00".
    name: "Kursalon",
    location: "Kúpele Nimnica 106, 020 71 Nimnica",
    mapQuery: "Kursalon, Kúpele Nimnica"
  },
  photos: {
    hero: {
      src: "./assets/titulna-praha.jpg",
      alt: "Janka a Šimon pri západe slnka s výhľadom na Prahu"
    },
    ceremony: {
      src: "./assets/svadobny-obrad-kostol.jpg",
      alt: "Kostol Najsvätejšej Trojice vo Sverepci so zvonicou a schodiskom"
    },
    venue: {
      src: "./assets/svadobna-hostina.jpg",
      alt: "Svadobná sála Kursalonu v Nimnici s prestretými stolmi a sklenenými lustrami"
    }
  },
  faq: [
    {
      question: "Dary",
      type: "gifts",
      answer: [
        "Najkrajším darom bude pre nás vaša prítomnosť a spoločné chvíle v náš svadobný deň.",
        "Ak by ste nás chceli potešiť aj niečím navyše, budeme vďační za príspevok na našu spoločnú budúcnosť."
      ]
    },
    {
      question: "Ubytovanie",
      answer: "Ak by ste po oslave radi zostali na noc v areáli kúpeľov Nimnica, dajte nám, prosím, vopred vedieť. Náklady na ubytovanie si hostia hradia individuálne."
    },
    { question: "Stravovanie", answer: "Stravovacie obmedzenia alebo alergie nám, prosím, oznámte vopred, aby sme ich mohli zohľadniť pri výbere menu." },
    { question: "Parkovanie", answer: "Podrobnosti o parkovaní doplníme pred svadbou." },
    { question: "Doprava", answer: "Podrobnosti o doprave do kostola aj o presune z kostola na hostinu vám upresníme pred svadbou." }
  ],
  rsvp: {
    demo: true,
    endpoint: "",
    maxGuests: 4
  }
};
