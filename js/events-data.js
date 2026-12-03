/* ==========================================================================
   Kelsbridge Community Wellbeing Hub — event data & shared helpers
   --------------------------------------------------------------------------
   Loaded as a classic script (not an ES module) so every page still works
   when opened directly from disk by double-clicking index.html.

   Dates are generated relative to "today" so the prototype never looks
   stale when it is marked or demonstrated.
   ========================================================================== */

(function (window) {
  "use strict";

  /* Service / event categories ------------------------------------------- */
  var CATEGORIES = {
    mental:    "Mental health",
    movement:  "Physical activity",
    family:    "Family support",
    money:     "Money & advice",
    social:    "Social connection",
    laterlife: "Later life"
  };

  /* Build a Date N days from today, at a fixed time of day ----------------- */
  function inDays(offset, hours, minutes) {
    var now = new Date();
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset,
      hours || 9,
      minutes || 0,
      0,
      0
    );
  }

  /* The programme ---------------------------------------------------------
     Each event is a plain object so it can be rendered by the calendar,
     the event list and the booking form without duplication.
     ---------------------------------------------------------------------- */
  var EVENTS = [
    {
      id: "walk-and-talk",
      title: "Walk & Talk in Kelsbridge Park",
      category: "movement",
      start: inDays(3, 10, 0),
      end: inDays(3, 11, 30),
      venue: "Kelsbridge Park",
      address: "Meet at the Weaver Street entrance, Kelsbridge BF1 2LD",
      summary: "A gentle guided walk with a trained volunteer. Come on your own or bring a friend.",
      description: "A relaxed 45-minute loop on level paths, followed by tea from the mobile café. No experience needed and you can walk at your own pace. Led by our Health Walk volunteers, who are all first-aid trained.",
      places: 20,
      accessibility: ["Step-free route", "Benches every 200m", "Dogs on leads welcome"],
      featured: true
    },
    {
      id: "managing-stress",
      title: "Managing Stress: a practical workshop",
      category: "mental",
      start: inDays(6, 18, 0),
      end: inDays(6, 19, 30),
      venue: "The Hub, Room 2",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "Learn three simple techniques you can use the same day. Small group, friendly pace.",
      description: "Run by a qualified psychological wellbeing practitioner. We look at what stress does to the body, practise breathing and grounding techniques, and talk about where to get further support if you want it.",
      places: 14,
      accessibility: ["Step-free access", "Hearing loop", "Quiet room available", "Easy-read handout"],
      featured: true
    },
    {
      id: "family-fun-morning",
      title: "Family Fun Morning",
      category: "family",
      start: inDays(9, 10, 0),
      end: inDays(9, 12, 0),
      venue: "The Hub, Main Hall",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "Crafts, soft play and a healthy snack bar for children aged 0–8 and their grown-ups.",
      description: "A free drop-in morning run with our family support team and local volunteers. Includes a sensory corner for younger children and a quiet space for anyone who needs a break.",
      places: 40,
      accessibility: ["Step-free access", "Sensory quiet corner", "Baby changing", "Free parking"],
      featured: false
    },
    {
      id: "budgeting-basics",
      title: "Budgeting Basics with Kelsbridge Advice Centre",
      category: "money",
      start: inDays(13, 13, 0),
      end: inDays(13, 14, 30),
      venue: "The Hub, Room 1",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "A no-jargon session on managing bills, priority debts and where to get free advice.",
      description: "Delivered by an adviser from Kelsbridge Advice Centre. There is time at the end for one-to-one questions, and you can book a private follow-up appointment on the day.",
      places: 16,
      accessibility: ["Step-free access", "Large-print handouts", "Private follow-up available"],
      featured: false
    },
    {
      id: "coffee-and-company",
      title: "Coffee & Company",
      category: "social",
      start: inDays(16, 10, 30),
      end: inDays(16, 12, 0),
      venue: "The Old Dairy Café",
      address: "4 Market Street, Kelsbridge BF1 3AN",
      summary: "A weekly drop-in for anyone who would like a chat. First hot drink is on us.",
      description: "No booking pressure and no agenda — just a table, a brew and volunteers who are good at introductions if you would rather not start the conversation yourself.",
      places: 25,
      accessibility: ["Step-free access", "Quiet table available", "Free hot drink"],
      featured: false
    },
    {
      id: "chair-exercise",
      title: "Chair-Based Exercise",
      category: "movement",
      start: inDays(20, 11, 0),
      end: inDays(20, 11, 45),
      venue: "The Hub, Main Hall",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "Seated movement to music for strength and balance. Suitable for all abilities.",
      description: "Led by a qualified instructor and designed for people who find standing exercise difficult, or who are building confidence after a fall or illness. Carers are welcome to join in or wait in the lounge.",
      places: 18,
      accessibility: ["Seated throughout", "Step-free access", "Carer welcome", "Hearing loop"],
      featured: false
    },
    {
      id: "understanding-dementia",
      title: "Understanding Dementia",
      category: "laterlife",
      start: inDays(23, 14, 0),
      end: inDays(23, 15, 30),
      venue: "The Hub, Room 2",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "A friendly introduction for family members, carers and neighbours.",
      description: "Delivered with the local Alzheimer's Society group. Covers common signs, practical adjustments at home and the support available locally. There is no pressure to share your own situation.",
      places: 20,
      accessibility: ["Step-free access", "Hearing loop", "Written summary provided"],
      featured: false
    },
    {
      id: "sleep-and-wellbeing",
      title: "Sleep & Wellbeing (online)",
      category: "mental",
      start: inDays(27, 18, 30),
      end: inDays(27, 20, 0),
      venue: "Online — Zoom",
      address: "Joining link sent by email after booking",
      summary: "A 90-minute online session on sleep routines, screens and low mood.",
      description: "Join from home with your camera off if you prefer. The session is recorded for attendees only and a summary is emailed afterwards. Telephone dial-in is available for anyone without a reliable connection.",
      places: 30,
      accessibility: ["Join by phone", "Live captions", "Recording for attendees", "Camera optional"],
      featured: false
    },
    {
      id: "repair-cafe",
      title: "Repair Café & Chat",
      category: "social",
      start: inDays(31, 10, 0),
      end: inDays(31, 13, 0),
      venue: "The Hub, Workshop",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "Bring a small household item and learn how to fix it with our volunteer repairers.",
      description: "Toasters, lamps, hems and bike brakes — if it is small enough to carry in, bring it along. You stay with the repairer so you learn how it is done. Cakes and tea available by donation.",
      places: 24,
      accessibility: ["Step-free access", "Quiet hour 10:00–11:00", "Tea and cake by donation"],
      featured: false
    },
    {
      id: "family-first-aid",
      title: "Family First Aid for Parents",
      category: "family",
      start: inDays(34, 18, 0),
      end: inDays(34, 20, 0),
      venue: "The Hub, Room 1",
      address: "Kelsbridge Community Wellbeing Hub, 28 Weaver Street, KB1 4AB",
      summary: "Practical, hands-on first aid for babies and young children. Certificated.",
      description: "Run by a St John Ambulance trainer. Covers choking, burns, febrile seizures and CPR for infants and children. You will practise on manikins and leave with a certificate.",
      places: 12,
      accessibility: ["Step-free access", "Practise on manikins", "Certificate on completion"],
      featured: false
    }
  ];

  /* Sort chronologically once, so every consumer gets the same order ----- */
  EVENTS.sort(function (a, b) { return a.start - b.start; });

  /* Formatting helpers ---------------------------------------------------- */

  function formatDateLong(date) {
    return date.toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }

  function formatDateShort(date) {
    return date.toLocaleDateString("en-GB", {
      weekday: "short", day: "numeric", month: "short"
    });
  }

  function formatMonthYear(date) {
    return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  }

  function pad(number) { return number < 10 ? "0" + number : String(number); }

  function formatTime(date) {
    return pad(date.getHours()) + ":" + pad(date.getMinutes());
  }

  function formatTimeRange(start, end) {
    return formatTime(start) + " – " + formatTime(end);
  }

  /* A stable key for "which calendar day is this event on" */
  function dateKey(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  function categoryLabel(key) {
    return CATEGORIES[key] || "Community event";
  }

  /* Short, human sentence describing when an event happens */
  function formatWhen(event) {
    return formatDateLong(event.start) + ", " + formatTimeRange(event.start, event.end);
  }

  window.HUB = {
    events: EVENTS,
    categories: CATEGORIES,
    categoryLabel: categoryLabel,
    dateKey: dateKey,
    formatDateLong: formatDateLong,
    formatDateShort: formatDateShort,
    formatMonthYear: formatMonthYear,
    formatTime: formatTime,
    formatTimeRange: formatTimeRange,
    formatWhen: formatWhen
  };
})(window);
