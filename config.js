/* =========================================================
   EDIT YOUR WEDDING DETAILS HERE
   Everything on the website is filled in from this file.
   Times are Indian Standard Time (IST), format: YYYY-MM-DDTHH:MM
   ========================================================= */
window.WEDDING = {
  invocation: "॥ Shree Maruti Prasanna ॥\n॥ Shree Renukadevi Prasanna ॥",

  // Details taken from the Kannada card (Uppar.pdf)
  bride: {
    name: "Prathibha",
    fullName: "Prathibha",
    parents: "Daughter of Parvati & Late Malleshappa Uppar",
    about: "B.Sc., LL.M.",
    photo: "" // optional, e.g. "images/bride.jpg"
  },
  groom: {
    name: "Yallappa",
    fullName: "Yallappa",
    parents: "Son of Renuka & Fakirappa Aladakatti",
    about: "B.A., LL.M.",
    photo: ""
  },

  // Wedding muhurtham: Sunday 20-12-2026, 12:36 PM, Abhijit Lagna
  weddingDate: "2026-12-20T12:36",
  heroDate: "Sunday · 20th December 2026",
  city: "Dharwad, Karnataka",

  message:
    "By the grace of our family deity and the blessings of our elders, the wedding of our beloved Prathibha with Yallappa has been fixed. We warmly request you to attend with your family and bless the couple.",

  familyLine: "With best compliments — Smt. Parvati Malleshappa Uppar & the Uppar, Kambalennavar and Aladakatti families",
  hashtag: "Come to our Chikkamma's wedding! — Abhinandana & Trishika",

  venue: {
    name: "Shri Eshwara Devasthana",
    address: "Samudaya Bhavana, Gandhinagar, Dharwad – 580004",
    mapUrl: "https://www.google.com/maps/place/Shri+Ishwara+Temple/data=!4m7!3m6!1s0x3bb8d263e093f543:0x24d23dfa672d3e41!8m2!3d15.4367364!4d75.0190223!16s%2Fg%2F11cffxc8f",
    mapEmbed: "15.4367364,75.0190223" // map pin (latitude,longitude)
  },

  events: [
    {
      name: "Wedding Ceremony",
      theme: "wedding",
      icon: "🪔",
      start: "2026-12-20T12:36",
      hours: 3,
      venue: "Shri Eshwara Devasthana, Samudaya Bhavana, Gandhinagar, Dharwad",
      mapUrl: "https://www.google.com/maps/place/Shri+Ishwara+Temple/data=!4m7!3m6!1s0x3bb8d263e093f543:0x24d23dfa672d3e41!8m2!3d15.4367364!4d75.0190223!16s%2Fg%2F11cffxc8f",
      note: "Mangalya dharana & Akshata in the auspicious Abhijit Lagna, Sunday afternoon at 12:36.",
      dress: "Traditional reds & golds",
      colors: ["#9d0208", "#d00000", "#e9b949"]
    }
  ],

  info: [
    { icon: "📍", title: "Location", text: "Gandhinagar Main Road, Dharwad. Tap Get Directions above for the route." },
    { icon: "🙏", title: "Blessings", text: "Please come with your family and bless the bride and groom." },
    { icon: "🎁", title: "Gifts", text: "Your blessings and presence are the most precious gifts for us." },
    { icon: "📞", title: "Contact", text: "Praveen Uppar (Bride's Brother) & family", phone: ["7026773355", "8123858970"] }
  ],

  // RSVP: WhatsApp number with country code, digits only (e.g. "919876543210").
  // Leave empty to only show a thank-you message.
  rsvpWhatsApp: "917026773355",

  // RSVP → Google Sheet: paste the Apps Script Web app URL here
  // (setup steps are at the top of rsvp-apps-script.gs)
  rsvpSheetUrl: "",

  music: true // soft background melody after opening
};
