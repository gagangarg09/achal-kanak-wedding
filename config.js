/**
 * WEDDING INVITATION DETAILS — Achal Garg & Kanak Bansal
 * -------------------------------------------------------
 * All names, dates, venues, schedules, map link, QR code,
 * family lists, kids' notes (Bal Manuhar), and RSVP contacts
 * are stored here so any future update takes seconds.
 */
window.WEDDING_CONFIG = {
  // Couple & Branding (priority given to printed wedding card)
  groomFirst: "Achal",
  brideFirst: "Kanak",
  groomFull: "Chi. Achal Garg",
  brideFull: "Ayu. Kanak Bansal",
  hindiCoupleLine: "अचल संग कनक",
  monogram: "A & K",
  hashtag: "#AchalWedsKanak",
  title: "Achal & Kanak — Royal Wedding Invitation",

  // Sacred Invocation
  invocationHeading: "॥ श्री गणेशाय नमः ॥",
  invocationShloka:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः। निर्विघ्नं कुरु मे देव सर्व कार्येषु सर्वदा॥",

  // Grandparents & Parents
  grandparentsLine:
    "With the boundless grace of the Almighty, Mrs. Chandrakanta Garg & Late Mr. Ramkishore Garg (Bhadsyana wale) warmly invite you to celebrate the wedding of their beloved grandson",
  groomParents: "Son of Mrs. Renu Garg & Mr. Anuj Garg",
  brideParents: "Daughter of Mrs. Anu Bansal & Mr. Pintu Bansal (Meerut)",
  cordialLine:
    "We graciously request the honour of your presence and blessings as two families unite in celebration.",

  // Dates & Primary Venue
  dateRangeDisplay: "17 – 20 January 2027",
  weddingDayDisplay: "Tuesday, 19 January 2027",
  city: "Syana & Meerut",
  primaryVenue: "Lee Grand Banquet",
  primaryAddress: "Rithani / Partapur, Delhi Road, Meerut, Uttar Pradesh",
  mapUrl: "https://maps.app.goo.gl/xB8qDGFo4dXNsVgh9",
  venueQrImage: "./venue-qr.jpg",

  // Home Rituals & Baraat Departure Note
  homeVenueName: "Garg Residence",
  homeVenueAddress: "Laxmi Nagar, Banarsi Das Building, Bugrasi Road, Syana (Bulandshahr)",
  baraatNote:
    "The Royal Baraat will depart by bus at 5:00 PM on Tuesday, 19 January 2027 from our residence at Laxmi Nagar, Bugrasi Road, Syana to Lee Grand Banquet, Partapur, Meerut.",
  dailyGeetNote: "Traditional Geet every evening at 6:00 PM (गीत प्रतिदिन सायं 6 बजे)",

  // Live Countdown Target — Baraat Departure (IST +05:30)
  countdownTargetISO: "2027-01-19T17:00:00+05:30",
  countdownSubtitle: "Until the royal Baraat departs for Lee Grand Banquet, Meerut",

  // Optional custom background music MP3 URL.
  // Leave empty ("") to use the gentle built-in ambient chime.
  audioUrl: "",

  // RSVP Configuration
  rsvpEndpoint: "",
  rsvpWhatsApp: "918393912550",
  rsvpDeadline: "10 January 2027",
  contactLabel: "RSVP & Family Desk",
  contactPhone: "+91 83939 12550",
  contactEmail: "gagangarg9897@gmail.com",
  additionalPhones: ["94568 24730", "98975 47030", "94126 18841", "79007 00780"],

  // Save-the-date overall calendar block
  saveTheDate: {
    title: "Achal Garg & Kanak Bansal — Wedding",
    startISO: "2027-01-19T14:00:00+05:30",
    endISO: "2027-01-19T23:30:00+05:30",
    location: "Lee Grand Banquet, Rithani / Partapur, Delhi Road, Meerut",
    description:
      "Ghurchari at 2:00 PM, Baraat departure by bus at 5:00 PM from Laxmi Nagar, Bugrasi Road, Syana to Lee Grand Banquet, Meerut. #AchalWedsKanak",
  },

  // Events Schedule (exact details from both printed cards)
  events: [
    {
      id: "baan-chaak",
      rsvpLabel: "Baan, Chhai & Chaak · 17 Jan",
      rsvpValue: "Baan, Chhai & Chaak (17 Jan)",
      chapter: "day",
      tag: "Sunday · 17 January 2027",
      title: "Baan, Chhai & Chaak",
      hindiTitle: "बान छेई एवं चाक",
      image: "./haldi.png",
      imageAlt: "Hand-painted Rajasthani miniature ceremony inside an ornate ivory arched frame",
      date: "Sunday, 17 January 2027",
      time: "11:00 AM",
      venue: "Laxmi Nagar, Syana",
      venueDetail: "Banarsi Das Building, Bugrasi Road",
      description:
        "Auspicious morning rituals filled with warmth, turmeric blessings, marigold blooms, and sacred folk songs welcoming the wedding week.",
      note: "Traditional Geet follows daily at 6:00 PM.",
      startISO: "2027-01-17T11:00:00+05:30",
      endISO: "2027-01-17T14:00:00+05:30",
    },
    {
      id: "mehendi-bhaat",
      rsvpLabel: "Mehendi & Bhaat · 18 Jan",
      rsvpValue: "Mehendi & Bhaat (18 Jan)",
      chapter: "day",
      tag: "Monday · 18 January 2027",
      title: "Mehendi & Bhaat",
      hindiTitle: "मेहन्दी एवं भात",
      image: "./mehendi.png",
      imageAlt: "Hand-painted Rajasthani miniature Mehendi ceremony in a garden pavilion frame",
      date: "Monday, 18 January 2027",
      time: "Mehendi 5:00 PM · Bhaat 7:00 PM",
      venue: "Laxmi Nagar, Syana",
      venueDetail: "Banarsi Das Building, Bugrasi Road",
      description:
        "An afternoon of intricate henna artistry and laughter followed by the heartfelt Bhaat ceremony celebrating maternal love and cherished family bonds.",
      note: "Daily Geet gathering at 6:00 PM.",
      startISO: "2027-01-18T17:00:00+05:30",
      endISO: "2027-01-18T22:00:00+05:30",
    },
    {
      id: "wedding",
      rsvpLabel: "Wedding & Baraat · 19 Jan",
      rsvpValue: "Shubh Vivah & Baraat (19 Jan)",
      chapter: "night",
      tag: "Tuesday · 19 January 2027",
      title: "Shubh Vivah",
      hindiTitle: "शुभ-विवाह एवं बारात",
      image: "./wedding.png",
      imageAlt: "Hand-painted Rajasthani miniature wedding ceremony around a sacred fire inside an arched frame",
      date: "Tuesday, 19 January 2027",
      time: "Ghurchari 2:00 PM · Baraat Departure 5:00 PM",
      venue: "Lee Grand Banquet",
      venueDetail: "Rithani / Partapur, Delhi Road, Meerut",
      description:
        "The sacred wedding celebration of Achal & Kanak — beginning with Ghurchari at 2:00 PM and the royal Baraat procession departing at 5:00 PM for Meerut.",
      note: "Baraat bus departs from Laxmi Nagar, Bugrasi Road, Syana to Lee Grand Banquet, Partapur, Meerut.",
      startISO: "2027-01-19T14:00:00+05:30",
      endISO: "2027-01-19T23:30:00+05:30",
    },
    {
      id: "sangeet",
      rsvpLabel: "Mahila Sangeet · 20 Jan",
      rsvpValue: "Mahila Sangeet (20 Jan)",
      chapter: "night",
      tag: "20 January 2027",
      title: "Mahila Sangeet",
      hindiTitle: "महिला संगीत",
      image: "./sangeet.png",
      imageAlt: "Hand-painted Rajasthani miniature Sangeet celebration with musicians and dancers",
      date: "20 January 2027",
      time: "2:00 PM",
      venue: "Laxmi Nagar, Syana",
      venueDetail: "Banarsi Das Building, Bugrasi Road",
      description:
        "A joyful afternoon celebration of music, dhol rhythms, traditional folk songs, and warm family festivities celebrating the newlyweds.",
      note: "Please confirm exact weekday if adjusted (card printed Thursday, 20 January 2027).",
      startISO: "2027-01-20T14:00:00+05:30",
      endISO: "2027-01-20T18:00:00+05:30",
    },
  ],

  // Key Venue & Baraat Details (replaces dummy travel/hotel cards)
  logistics: [
    {
      label: "Baraat Departure",
      title: "Syana to Meerut by Bus",
      detail:
        "Baraat departs by bus at 5:00 PM on Tuesday, 19 January 2027 from our residence: Laxmi Nagar, Bugrasi Road, Syana (Bulandshahr) to Lee Grand Banquet, Partapur, Meerut.",
    },
    {
      label: "Home Ceremonies Venue",
      title: "Laxmi Nagar, Syana",
      detail:
        "Baan-Chhai-Chaak, Mehendi, Bhaat, Ghurchari, and Mahila Sangeet take place at Banarsi Das Building, Laxmi Nagar, Bugrasi Road, Syana. Daily Geet begins at 6:00 PM.",
    },
  ],

  // Family Circles (exact names from both printed cards)
  familyGroups: [
    {
      heading: "Vinit · With Warm Regards",
      hindi: "विनीत",
      names: [
        "Sanjay Garg",
        "Sudhir Garg",
        "Pankaj Garg",
        "Deepak Garg",
        "Manoj Garg",
        "Kapil Garg",
        "Himanshu Garg",
        "Mohit Garg",
      ],
    },
    {
      heading: "Darshanabhilashi · Eagerly Awaiting",
      hindi: "दर्शनाभिलाषी",
      names: [
        "Dipanshu Garg",
        "Aanshik Garg",
        "Apoorv Garg",
        "Anmol Garg",
        "Praful Garg",
        "Ujjwal Garg",
        "Lakshya Garg",
        "Gopal Garg",
      ],
    },
    {
      heading: "Vineeta · Warmly Hosting",
      hindi: "विनीता",
      names: [
        "Khushboo",
        "Reshu",
        "Kajal",
        "Kanika",
        "Ginni",
        "Kavita",
        "Geeta",
        "Jyoti",
        "Diksha",
        "Nidhi",
        "Shreya",
        "Riya",
        "Yashvi",
        "Surbhi",
      ],
    },
  ],

  // Kids' Invitations (Bal Manuhar — exact couplets from printed card)
  balManuhar: [
    {
      couplet:
        "रिश्तों की मिठास है, अपनों का प्यार है,\nमेरे चाचा की शादी में आपका दिल से इन्तज़ार है।",
      kids: "अवंत गर्ग, मानविक गर्ग, श्री गर्ग, योशिका गर्ग",
    },
    {
      couplet:
        "आपके न आने से खुशी हमारी आधी है,\nयाद रखना ये हमारे मामा की शादी है,\nइसलिए आपको आना ही है, ये ज़िद आपसे हमारी है।",
      kids: "आदिश्री, नितिज्ञा अग्रवाल",
    },
  ],

  footerQuote: "Your gracious presence and blessings will make this celebration truly complete.",
};
