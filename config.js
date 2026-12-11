/* =========================================================
   EDIT YOUR WEDDING DETAILS HERE
   Everything on the website is filled in from this file.
   Times are Indian Standard Time (IST), format: YYYY-MM-DDTHH:MM
   ========================================================= */
window.WEDDING = {
  invocation: "॥ Shree Ganeshaya Namah ॥",

  // ⚠ ALL DETAILS BELOW ARE PLACEHOLDERS — replace with the real ones
  bride: {
    name: "Bride",                       // ← bride's name (Praveen's sister)
    fullName: "Bride",
    parents: "Daughter of Mr. & Mrs. ___",
    about: "Graceful, kind & the light of our family",
    photo: "" // optional, e.g. "images/bride.jpg"
  },
  groom: {
    name: "Groom",                       // ← groom's name
    fullName: "Groom",
    parents: "Son of Mr. & Mrs. ___",
    about: "Warm, caring & forever by her side",
    photo: ""
  },

  // Main wedding moment (wedding day)
  weddingDate: "2027-01-21T10:30",
  heroDate: "21st January 2027",       // date shown on the main banner
  coinDay: "20 & 21",                  // day shown on the scratch coin
  countdownDate: "2027-01-20T16:00",   // countdown runs to the reception
  city: "City, State, India",

  message:
    "With hearts full of joy, we invite you to bless the couple as they begin their beautiful journey together. Your presence will make our celebration complete.",

  familyLine: "Awaiting your gracious presence — The ___ & ___ Families",
  hashtag: "#BrideWedsGroom",

  venue: {
    name: "Venue Name",
    address: "Venue address",
    mapUrl: "",                          // ← Google Maps link of the venue
    mapEmbed: ""                         // ← map pin "latitude,longitude"
  },

  events: [
    {
      name: "Mehendi",
      theme: "mehendi",
      icon: "🌿",
      start: "2027-01-19T17:00",
      hours: 4,
      venue: "Bride's Residence",
      mapUrl: "",
      note: "Henna, music & beautiful stories.",
      dress: "Greens & florals",
      colors: ["#2d6a4f", "#52b788", "#b7e4c7"]
    },
    {
      name: "Haldi",
      theme: "haldi",
      icon: "🌼",
      start: "2027-01-20T10:00",
      hours: 3,
      venue: "Bride's Residence",
      mapUrl: "",
      note: "A splash of turmeric, laughter & sunshine.",
      dress: "Shades of yellow",
      colors: ["#ffd23f", "#ffb703", "#fb8500"]
    },
    {
      name: "Reception",
      theme: "reception",
      icon: "🥂",
      start: "2027-01-20T16:00",
      hours: 5,
      venue: "Venue Name",
      mapUrl: "",
      note: "An evening of dinner, blessings & celebration.",
      dress: "Royal evening wear",
      colors: ["#03045e", "#0e7c7b", "#e9b949"]
    },
    {
      name: "Wedding Ceremony",
      theme: "wedding",
      icon: "🪔",
      start: "2027-01-21T10:30",
      hours: 3,
      venue: "Venue Name",
      mapUrl: "",
      note: "The sacred rituals — witness two souls become one.",
      dress: "Traditional reds & golds",
      colors: ["#9d0208", "#d00000", "#e9b949"]
    }
  ],

  info: [
    { icon: "🚗", title: "Travel", text: "Free shuttle to the venue on event days." },
    { icon: "🏨", title: "Stay", text: "Rooms are reserved for outstation guests. Please call us to book yours." },
    { icon: "🎁", title: "Gifts", text: "Your blessings and presence are the most precious gifts for us." },
    { icon: "📞", title: "Contact", text: "Praveen (Bride's Brother)", phone: "" } // ← add phone number
  ],

  // RSVP: WhatsApp number with country code, digits only (e.g. "919876543210").
  // Leave empty to only show a thank-you message.
  rsvpWhatsApp: "",

  // RSVP → Google Sheet: paste the Apps Script Web app URL here
  // (setup steps are at the top of rsvp-apps-script.gs)
  rsvpSheetUrl: "",

  music: true // soft background melody after opening
};
