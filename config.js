// ====== EDIT ONLY THIS FILE to change the website ======
window.SITE = {
  title: "INNOVATIX’26 2.0",
  date: "2026-12-30",                    // YYYY-MM-DD
  start: "2026-12-30T08:45:00+05:30",    // countdown target
  venue: "Sir C.V. Raman Hall, S&H block",
  address: "Kongu Engineering College, Perundurai, Erode - 638060, Tamil Nadu.",
  mapLink: "https://maps.app.goo.gl/8f9ffFk1eCsGFTto9",

  // Paste your NEW Google Form link here (it also handles payment)
  formLink: "PASTE_YOUR_GOOGLE_FORM_LINK_HERE",
  registrationOpen: true,

  csiFee: 120,
  nonCsiFee: 240,
  deadline: "Dec 27",
  contacts: [
    "Athvaitha - 9677511479",
    "Barathram - 6380564753",
    "Kaniesh Raj - 8608269338"
  ],
  transport: "Perundurai Bus Stand ⇄ KEC — Morning: 7:00 AM - 8:45 AM | Evening: 4:15 PM - 6:30 PM",

  // competition: true = shows in the "Events" cards AND the schedule; false = schedule only
  events: [
    { time: "08:45 AM", name: "Opening Ceremony",      venue: "Sir C.V. Raman Hall", desc: "Welcome address and inauguration.", competition: false },
    { time: "09:30 AM", name: "Technical Thesis", image: "images/technical-thesis.svg",      venue: "Sir C.V. Raman Hall", desc: "Present a well-crafted paper on impactful tech topics. Team of 2-3.", competition: true },
    { time: "10:30 AM", name: "Visual Logic", image: "images/visual-logic.svg",          venue: "Sir C.V. Raman Hall", desc: "Pure CSS game jam — no JavaScript. 60 mins, individual or 2.", competition: true },
    { time: "11:30 AM", name: "Pixel Perfect", image: "images/pixel-perfect.svg",         venue: "Sir C.V. Raman Hall", desc: "CSS art battle using only divs and styles. 60 mins, individual or 2.", competition: true },
    { time: "01:30 PM", name: "Single View Studio", image: "images/single-view-studio.svg",    venue: "Sir C.V. Raman Hall", desc: "Figma app sprint — a full mobile UI on one screen. 60 mins, individual or 2.", competition: true },
    { time: "02:30 PM", name: "The Predictive Parser", image: "images/predictive-parser.svg", venue: "Sir C.V. Raman Hall", desc: "Predict code output without running it. 2 rounds, individual.", competition: true },
    { time: "03:45 PM", name: "Valedictory & Prizes",  venue: "Sir C.V. Raman Hall", desc: "Prize distribution and closing.", competition: false }
  ]
};
