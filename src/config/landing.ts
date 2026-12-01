/**
 * Keyword landing pages for local SEO ("PG for girls in Satellite", "PG near ISRO", ...).
 *
 * `ready: false` keeps a page noindex and out of the sitemap. Flip it to true once the
 * TODO inputs (monthly rent, girls-only units, rules, real distances) are filled in.
 */

export interface LandingSection {
  heading: string;
  body: string[];
}

export interface LandingPageConfig {
  slug: string;
  ready: boolean;
  /** Short name used in breadcrumbs, footer and cross-links. */
  label: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  highlights: string[];
  sections: LandingSection[];
  /** Monthly rent rows — leave empty until the owner supplies real numbers. */
  pricing: { type: string; rent: string; includes: string }[];
  faqs: { q: string; a: string }[];
  /** Slugs of related landing pages for internal linking. */
  related: string[];
  /** Search phrases this page targets. Rendered as meta keywords. */
  keywords?: string[];
  /** Footer grouping: "near" pages target a college, office hub or transport point. */
  group?: "near";
}

const INCLUDES =
  "AC, Wi-Fi, hot water, RO drinking water, power backup, locker, reading light, privacy curtain, kitchen access";

const SHARING_PRICING = [
  {
    type: "Monthly stay (30 nights), 4- or 6-sharing bed",
    rent: "About ₹8,100–₹12,000 per bed per month",
    includes: INCLUDES,
  },
  {
    type: "4-sharing room",
    rent: "From ₹700/bed/night, lower for longer stays",
    includes: INCLUDES,
  },
  {
    type: "6-sharing room",
    rent: "From ₹700/bed/night, lower for longer stays",
    includes: INCLUDES,
  },
];

const FOOD_SECTION: LandingSection = {
  heading: "Food: optional meals, or cook your own",
  body: [
    "Meals are not part of the base rent, so you only pay for food if you want it. A food (tiffin) add-on is available at extra cost. Message us on WhatsApp for the current meal plan and price.",
    "If you prefer to cook, there is a self-cooking kitchen with a gas stove, an induction cooktop, a refrigerator and an electric kettle. An iron and ironing board and hot water are available too. Jodhpur Cross Roads, a couple of minutes' walk away, has cafes, chai stalls and groceries.",
  ],
};

const RULES_SECTION: LandingSection = {
  heading: "Curfew, late entry and visitors",
  body: [
    "There is no curfew. Residents can enter and leave at any hour, 24 hours a day, using the biometric or keycard entry. Late shifts, night classes and late trains are not a problem.",
    "Visitors are welcome between 10:00 AM and 10:00 PM. Visitors are not allowed to stay after 10:00 PM, which keeps the rooms safe and quiet for everyone who lives here.",
  ],
};

const DEPOSIT_SECTION: LandingSection = {
  heading: "Deposit and payment terms",
  body: [
    "There is no security deposit for a one-month stay, and no deposit if you pay the full amount in one go. For other stay lengths and payment plans, message us on WhatsApp for the current deposit and notice terms before you pay, and ask for them in writing.",
  ],
};

const SMART_ROOM_SECTION: LandingSection = {
  heading: "Smart rooms: fingerprint locks and phone control",
  body: [
    "Our smart rooms use fingerprint locks, and doors can be opened from your phone. The AC and fans can also be controlled from your phone, so you can cool the room before you walk in.",
  ],
};

const TRANSPORT_SECTION: LandingSection = {
  heading: "Getting here: bus, metro, airport and railway stations",
  body: [
    "The nearest metro station is a short walk away, and SG Highway is about 5 minutes by car. Autos and cabs are easy to find at Jodhpur Cross Roads.",
    "From Sardar Vallabhbhai Patel International Airport it is roughly 15 km, about 35 to 45 minutes by cab depending on traffic. Kalupur Railway Station is roughly 10 km away, and Sabarmati Junction roughly 12 km. These are approximate road distances, so check the live route in your maps app before you travel.",
  ],
};

const COMING_SOON_SECTION: LandingSection = {
  heading: "Coming soon: Flat A-102 in the same building",
  body: [
    "We are opening a second stay in Flat A-102, Aishwarya Apartments, at the same address. It will have smaller 3-4 sharing rooms and 1-2 sharing rooms for guests who want more privacy. Message us on WhatsApp to be told when it opens.",
  ],
};

const LOCATION_SECTION: LandingSection = {
  heading: "Where we are: Jodhpur Village, Satellite",
  body: [
    "We are in Aishwarya Apartments, opposite Star Bazaar in Jodhpur Village, Satellite, Ahmedabad 380015. The ISRO Space Applications Centre is only about 500 metres away, and Jodhpur Cross Roads, with its cafes, chai stalls, pharmacies and everyday shops, is a couple of minutes' walk.",
    "Satellite is one of the most connected parts of western Ahmedabad. SG Highway, Vastrapur and Bodakdev are all within easy reach, and the nearest metro station is a short walk.",
  ],
};

const SAFETY_SECTION: LandingSection = {
  heading: "Safety, security and comfort",
  body: [
    "The building has 24-hour security, CCTV cameras, biometric or keycard entry and a female warden or staff member. Fingerprint locks secure the smart rooms, and every bed has its own locker, reading light and power socket.",
    "Rooms are air-conditioned, hot water and RO drinking water are available, there is power backup, and the Wi-Fi is fast enough for video calls and remote work.",
    "A host is available on WhatsApp for anything you need, from room questions to local recommendations.",
  ],
};

export const landingPages: LandingPageConfig[] = [
  {
    slug: "girls-pg-satellite-ahmedabad",
    ready: true,
    label: "Girls PG in Satellite",
    title: "Girls PG in Satellite, Ahmedabad (Near ISRO) | Safe Girls Hostel",
    description:
      "Safe girls PG and ladies hostel in Satellite, Jodhpur Village, Ahmedabad, 500 m from ISRO and opposite Star Bazaar. AC rooms, Wi-Fi, lockers and 24h security. Contact for rent and availability.",
    h1: "Girls PG in Satellite, Ahmedabad",
    eyebrow: "Girls PG & Ladies Hostel · Near ISRO",
    intro:
      "Looking for a safe, clean girls PG in Satellite, Ahmedabad? We offer AC rooms, fast Wi-Fi, personal lockers and 24-hour security in Jodhpur Village, next to Star Bazaar and only 500 metres from ISRO SAC, with SG Highway and Vastrapur a short ride away.",
    highlights: [
      "Girls-only rooms",
      "24-hour security",
      "AC rooms with lockers",
      "Fast Wi-Fi",
      "Opposite Star Bazaar",
      "500 m from ISRO SAC",
    ],
    sections: [
      LOCATION_SECTION,
      {
        heading: "Who this girls PG is for",
        body: [
          "Students, interns, and working women who want a safe, comfortable base in Ahmedabad without the hassle of renting and furnishing a flat. Whether you are joining a company on SG Highway, studying nearby, or moving for an internship at ISRO, you can move in with a suitcase and start your month.",
        ],
      },
      SAFETY_SECTION,
      SMART_ROOM_SECTION,
      FOOD_SECTION,
      RULES_SECTION,
      DEPOSIT_SECTION,
      TRANSPORT_SECTION,
      COMING_SOON_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG with no curfew Ahmedabad",
      "girls PG with CCTV Ahmedabad",
      "girls PG without deposit Ahmedabad",
      "girls PG in Satellite Ahmedabad",
      "ladies hostel Satellite Ahmedabad",
      "girls PG near ISRO",
      "girls PG Jodhpur Village",
      "girls PG with AC Ahmedabad",
      "safe girls PG Ahmedabad",
    ],
    faqs: [
      {
        q: "How much is a girls PG in Satellite, Ahmedabad per month?",
        a: "Our monthly stay works out to about ₹8,100–₹12,000 per bed for 30 nights, depending on the current discount. The per-night price drops the longer you stay. Food is extra and optional.",
      },
      {
        q: "Is food included in the girls PG?",
        a: "Meals are not included in the rent. A food (tiffin) add-on is available at extra cost, and there is also a self-cooking kitchen with gas, induction, a refrigerator and a kettle.",
      },
      {
        q: "Is this a girls-only PG in Satellite, Ahmedabad?",
        a: "Yes, the girls PG rooms are for women only. Message us on WhatsApp to confirm which rooms and floors are currently available.",
      },
      {
        q: "How far is the PG from ISRO Space Applications Centre?",
        a: "We are about 500 metres from the ISRO SAC campus, a few minutes' walk, in Jodhpur Village, Satellite.",
      },
      {
        q: "Is the girls PG safe?",
        a: "The building has 24-hour security, CCTV cameras, biometric or keycard entry and a female warden or staff member. Smart rooms have fingerprint locks, every bed has a personal locker, and a host is reachable on WhatsApp at any time.",
      },
      {
        q: "Does the girls PG have a curfew?",
        a: "No. There is no curfew. Residents can enter at any hour, 24 hours a day.",
      },
      {
        q: "Can I return late at night?",
        a: "Yes. Entry is open 24 hours with biometric or keycard access, and the building has 24-hour security and CCTV.",
      },
      {
        q: "Is there CCTV in the PG?",
        a: "Yes. The PG has CCTV cameras along with 24-hour security and biometric or keycard entry.",
      },
      {
        q: "Is there a female warden or staff?",
        a: "Yes. A female warden or staff member is part of the team.",
      },
      {
        q: "What are fingerprint locks and smart rooms?",
        a: "Smart rooms have fingerprint locks, and doors can be opened from your phone. The AC and fans can also be controlled from your phone.",
      },
      {
        q: "Is there power backup and drinking water?",
        a: "Yes. The PG has power backup and RO drinking water, plus hot water.",
      },
      {
        q: "Is a security deposit required?",
        a: "No deposit is needed for a one-month stay, and none if you pay the full amount in one go. For other stay lengths, message us on WhatsApp for the current terms.",
      },
      {
        q: "What facilities are included?",
        a: "AC, Wi-Fi, hot water, RO drinking water, power backup, a locker, a reading light, a privacy curtain and kitchen access. Ask us on WhatsApp what else you need.",
      },
      {
        q: "What are the visitor timings?",
        a: "Visitors are allowed from 10:00 AM to 10:00 PM. They cannot stay after 10:00 PM.",
      },
      {
        q: "Where do I keep my things?",
        a: "Every bed has its own locker, a reading light and a power socket.",
      },
      {
        q: "Is there a place to study?",
        a: "Each bed has a reading light and a privacy curtain, and the Wi-Fi is fast. Ask us on WhatsApp about quiet hours.",
      },
      {
        q: "How do I get here from the airport or railway station?",
        a: "The airport is roughly 15 km away, about 35 to 45 minutes by cab. Kalupur Railway Station is roughly 10 km and Sabarmati Junction roughly 12 km. Check your maps app for live traffic.",
      },
      {
        q: "Can I visit before booking?",
        a: "Yes. Message us on WhatsApp to schedule a visit and see the rooms before you decide.",
      },
    ],
    related: [
      "girls-pg-with-food-ahmedabad",
      "girls-pg-without-food-ahmedabad",
      "budget-girls-pg-ahmedabad",
      "girls-pg-near-iim-ahmedabad-university",
      "girls-pg-near-cept-nid-ahmedabad",
      "girls-pg-near-titanium-shivalik-satellite",
      "girls-pg-near-lj-gls-colleges-ahmedabad",
      "pg-near-airport-railway-station-ahmedabad",
      "pg-near-isro-ahmedabad",
    ],
  },
  {
    slug: "pg-near-isro-ahmedabad",
    ready: true,
    label: "PG near ISRO",
    title: "PG Near ISRO SAC, Ahmedabad | Satellite & Jodhpur Village",
    description:
      "PG and hostel just 500 m from ISRO Space Applications Centre, Satellite, Ahmedabad. AC rooms, Wi-Fi, lockers and flexible stays for interns, trainees and new joiners.",
    h1: "PG near ISRO, Ahmedabad",
    eyebrow: "PG near ISRO SAC · Satellite",
    intro:
      "Joining ISRO SAC as an intern, project trainee or new employee? Our PG in Jodhpur Village, Satellite is just 500 metres from the campus, with AC rooms, Wi-Fi, lockers and flexible month-to-month stays.",
    highlights: [
      "500 m from ISRO SAC",
      "Flexible stays, weekly to monthly",
      "AC and Wi-Fi",
      "Personal lockers",
      "Shared kitchen",
      "Metro nearby",
    ],
    sections: [
      LOCATION_SECTION,
      {
        heading: "A base for interns and new joiners",
        body: [
          "Interns and project trainees often need a place for a few weeks or months, not a year-long lease. Our stays are flexible, and the per-night price drops automatically for longer stays, so you only pay for the time you need.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      COMING_SOON_SECTION,
    ],
    pricing: SHARING_PRICING,
    faqs: [
      {
        q: "Is this PG near ISRO SAC in Ahmedabad?",
        a: "Yes. We are about 500 metres from the ISRO Space Applications Centre in Jodhpur Village, Satellite, a few minutes' walk.",
      },
      {
        q: "Can I stay for just a few weeks as an intern?",
        a: "Yes. Stays are flexible, from a few nights to monthly, and longer stays cost less per night.",
      },
      {
        q: "Are there rooms for girls and for boys?",
        a: "We have girls-only and mixed options. Message us on WhatsApp with your dates and we will confirm what is available.",
      },
      {
        q: "Is food included?",
        a: "Meals are not part of the base price. A food (tiffin) add-on is available at extra cost, or you can cook in the self-cooking kitchen (gas, induction, refrigerator, kettle). Plenty of food options are also within a 5-minute walk.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "pg-for-students-ahmedabad", "hostel-in-ahmedabad"],
  },
  {
    slug: "co-ed-pg-satellite-ahmedabad",
    ready: true,
    label: "Co-ed PG in Satellite",
    title: "Co-ed PG & Hostel in Satellite, Ahmedabad | Boys & Girls",
    description:
      "Co-ed PG and hostel in Satellite, Jodhpur Village, Ahmedabad. Private and shared rooms for boys and girls with AC, Wi-Fi, lockers and 24h security.",
    h1: "Co-ed PG & Hostel in Satellite, Ahmedabad",
    eyebrow: "Co-ed PG · Boys & Girls",
    intro:
      "A friendly co-ed PG and hostel in Satellite, Ahmedabad for students, working professionals and remote workers. Shared dorms and private rooms, AC, fast Wi-Fi and 24-hour security, right opposite Star Bazaar.",
    highlights: [
      "Boys & girls welcome",
      "Dorms and private rooms",
      "AC and Wi-Fi",
      "24-hour security",
      "Shared kitchen",
      "Opposite Star Bazaar",
    ],
    sections: [
      LOCATION_SECTION,
      {
        heading: "Shared and private options",
        body: [
          "Pick a bed in a 4-sharing or 6-sharing room, or book a whole room for your group. Each bed has a privacy curtain, reading light, power socket and locker.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      COMING_SOON_SECTION,
    ],
    pricing: SHARING_PRICING,
    faqs: [
      {
        q: "Is this a co-ed PG in Satellite?",
        a: "Yes, we have mixed dorms and private rooms. Girls-only rooms are also available on request.",
      },
      {
        q: "Can I book a whole room for my group?",
        a: "Yes. If your group fills every bed in a room, you have it to yourselves. Message us on WhatsApp to confirm.",
      },
      {
        q: "Are there discounts for monthly stays?",
        a: "Yes. The per-night rate drops automatically with each extra night, with the lowest rate for stays of 27 nights or more.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "hostel-in-ahmedabad", "pg-near-isro-ahmedabad"],
  },
  {
    slug: "hostel-in-ahmedabad",
    ready: true,
    label: "Hostel in Ahmedabad",
    title: "Hostel in Ahmedabad (Satellite) | Backpacker Dorm Beds",
    description:
      "Backpacker hostel in Satellite, Ahmedabad. Bunk beds with privacy curtains, AC, Wi-Fi and lockers. Book direct with no middleman and no markup.",
    h1: "Hostel in Ahmedabad: Project Odyssey",
    eyebrow: "Backpacker Hostel · Satellite",
    intro:
      "Project Odyssey is a boutique backpacker hostel in Satellite, Ahmedabad. Bunk beds with privacy curtains, AC, Wi-Fi and lockers, a shared kitchen, and a community of fellow travellers. Book direct with no OTA markup.",
    highlights: [
      "Bunk beds with privacy curtains",
      "AC and Wi-Fi",
      "Personal lockers",
      "Shared kitchen",
      "Book direct, no markup",
      "Near metro",
    ],
    sections: [LOCATION_SECTION, SAFETY_SECTION, RULES_SECTION, COMING_SOON_SECTION],
    pricing: SHARING_PRICING,
    faqs: [
      {
        q: "How much is a hostel bed in Ahmedabad?",
        a: "Beds start at ₹700 per night, and the rate drops automatically for longer stays.",
      },
      {
        q: "Can I book directly?",
        a: "Yes. Send a request on WhatsApp or use the booking page. We confirm within a few hours.",
      },
    ],
    related: ["co-ed-pg-satellite-ahmedabad", "pg-near-isro-ahmedabad", "girls-pg-satellite-ahmedabad"],
  },
  {
    slug: "pg-for-students-ahmedabad",
    ready: true,
    label: "Student PG in Ahmedabad",
    title: "PG for Students in Ahmedabad (Satellite) | Affordable Student Stay",
    description:
      "Affordable PG for students in Satellite, Ahmedabad. AC rooms, Wi-Fi, lockers and a shared kitchen, with flexible monthly stays near colleges and coaching centres.",
    h1: "PG for Students in Satellite, Ahmedabad",
    eyebrow: "Student PG · Satellite",
    intro:
      "A comfortable, affordable PG for students in Satellite, Ahmedabad. Quiet study-friendly rooms with AC, Wi-Fi, lockers and a shared kitchen, with flexible monthly stays.",
    highlights: [
      "Study-friendly rooms",
      "Fast Wi-Fi",
      "Shared kitchen",
      "Monthly stays",
      "24-hour security",
      "Metro nearby",
    ],
    sections: [LOCATION_SECTION, SAFETY_SECTION, RULES_SECTION, COMING_SOON_SECTION],
    pricing: SHARING_PRICING,
    faqs: [
      {
        q: "Is there a PG for students in Satellite, Ahmedabad?",
        a: "Yes. We offer monthly stays with AC, Wi-Fi, lockers and a shared kitchen in Jodhpur Village, Satellite.",
      },
      {
        q: "Is a deposit required?",
        a: "No deposit for a one-month stay, and none if you pay in full in one go. For other stays, message us on WhatsApp for the current terms.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "co-ed-pg-satellite-ahmedabad", "pg-near-isro-ahmedabad"],
  },
  {
    slug: "girls-pg-with-food-ahmedabad",
    ready: true,
    label: "Girls PG with food",
    title: "Girls PG with Food in Ahmedabad (Satellite) | Tiffin Add-on & Kitchen",
    description:
      "Girls PG in Satellite, Ahmedabad with an optional food (tiffin) add-on and a self-cooking kitchen. AC rooms, Wi-Fi, lockers and 24h security. See monthly rent and ask for the meal plan.",
    h1: "Girls PG with food in Ahmedabad",
    eyebrow: "Girls PG · Food add-on available",
    intro:
      "Want a girls PG in Ahmedabad where food is taken care of? Our girls PG in Jodhpur Village, Satellite offers an optional food (tiffin) add-on on top of the room rent, so you pay for meals only if you want them. You can also cook your own food in our fully equipped kitchen.",
    highlights: [
      "Optional food (tiffin) add-on",
      "Self-cooking kitchen",
      "Girls-only rooms",
      "AC and fast Wi-Fi",
      "24-hour security",
      "500 m from ISRO SAC",
    ],
    sections: [
      {
        heading: "How food works at our girls PG",
        body: [
          "Many Ahmedabad PGs bundle food into one fixed rent, which you pay even on days you eat out. We keep room rent and food separate. The room is the base price, and the food add-on is a choice you can take or skip.",
        ],
      },
      FOOD_SECTION,
      LOCATION_SECTION,
      SAFETY_SECTION,
      RULES_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG with food in Ahmedabad",
      "girls PG with meals Ahmedabad",
      "ladies PG with tiffin Ahmedabad",
      "girls hostel with food Ahmedabad",
      "girls PG food included Ahmedabad",
    ],
    faqs: [
      {
        q: "Is there a girls PG with food in Ahmedabad?",
        a: "Yes. Our girls PG in Satellite has an optional food (tiffin) add-on at extra cost. Message us on WhatsApp for the current meal plan and price.",
      },
      {
        q: "Is food included in the rent?",
        a: "No. The room rent does not include meals, so you pay for food only if you choose the add-on.",
      },
      {
        q: "How much is the food add-on?",
        a: "The price depends on the meal plan. Message or call us on WhatsApp for the current price before you book.",
      },
      {
        q: "Can I cook my own food?",
        a: "Yes. There is a kitchen with a gas stove, an induction cooktop, a refrigerator and an electric kettle, so you can cook your own meals.",
      },
      {
        q: "What is the monthly rent for a girls PG here?",
        a: "A monthly stay works out to about ₹8,100–₹12,000 per bed for 30 nights, depending on the current discount. Food is extra.",
      },
      {
        q: "Is it a girls-only PG?",
        a: "We have girls-only rooms. Message us on WhatsApp to confirm which rooms are available for your dates.",
      },
    ],
    related: ["girls-pg-without-food-ahmedabad", "girls-pg-satellite-ahmedabad", "budget-girls-pg-ahmedabad"],
  },
  {
    slug: "girls-pg-without-food-ahmedabad",
    ready: true,
    label: "Girls PG without food",
    title: "Girls PG without Food in Ahmedabad | Self-Cooking Kitchen, Satellite",
    description:
      "Girls PG in Satellite, Ahmedabad with no compulsory meals. Cook in our kitchen with gas, induction and a fridge, or add tiffin when you want. AC rooms, Wi-Fi, lockers, 24h security.",
    h1: "Girls PG without food in Ahmedabad",
    eyebrow: "Girls PG · No compulsory meals",
    intro:
      "Prefer to cook, or eat out and save money? Our girls PG in Jodhpur Village, Satellite does not force a meal plan on you. You get a room and a fully equipped self-cooking kitchen, and you can add tiffin only on the days or months you want it.",
    highlights: [
      "No compulsory meal plan",
      "Gas, induction and fridge",
      "Electric kettle and iron",
      "Girls-only rooms",
      "AC and fast Wi-Fi",
      "24-hour security",
    ],
    sections: [
      {
        heading: "Why choose a PG without food",
        body: [
          "A rent with no food usually costs less, you control what you eat, and you can adjust to your own diet and schedule. It suits working women with irregular hours, students who like home-style cooking, and anyone who eats out often.",
        ],
      },
      FOOD_SECTION,
      LOCATION_SECTION,
      SAFETY_SECTION,
      RULES_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG without food Ahmedabad",
      "girls PG with kitchen Ahmedabad",
      "self cooking PG for girls Ahmedabad",
      "girls PG without meals Ahmedabad",
      "PG with cooking allowed Ahmedabad",
    ],
    faqs: [
      {
        q: "Is there a girls PG without food in Ahmedabad?",
        a: "Yes. Our girls PG in Satellite does not include meals in the rent, so there is no compulsory meal plan.",
      },
      {
        q: "Can I cook in the PG?",
        a: "Yes. A self-cooking kitchen is provided with a gas stove, an induction cooktop, a refrigerator and an electric kettle.",
      },
      {
        q: "Can I add food later if I need it?",
        a: "Yes. A food (tiffin) add-on is available at extra cost. Message us on WhatsApp for the current plan.",
      },
      {
        q: "Is a PG without food cheaper?",
        a: "The room rent has no food bundled in, so you only pay for meals you choose. A monthly stay works out to about ₹8,100–₹12,000 per bed.",
      },
      {
        q: "Is an iron available?",
        a: "Yes. An iron and ironing board and hot water are available.",
      },
    ],
    related: ["girls-pg-with-food-ahmedabad", "girls-pg-satellite-ahmedabad", "budget-girls-pg-ahmedabad"],
  },
  {
    slug: "budget-girls-pg-ahmedabad",
    ready: true,
    label: "Budget girls PG",
    title: "Budget Girls PG in Ahmedabad | Affordable Ladies PG in Satellite",
    description:
      "Affordable girls PG in Satellite, Ahmedabad from about ₹8,100 a month per bed. AC rooms, Wi-Fi, lockers and 24h security, with optional food. Compare rent and ask for today's price.",
    h1: "Budget girls PG in Ahmedabad",
    eyebrow: "Affordable Girls PG · Satellite",
    intro:
      "Looking for a cheap but safe girls PG in Ahmedabad? A bed in our girls PG in Jodhpur Village, Satellite costs about ₹8,100–₹12,000 a month for a 30-night stay, with AC, Wi-Fi, a locker and 24-hour security included. Food is optional, so you do not pay for meals you do not eat.",
    highlights: [
      "About ₹8,100–₹12,000 per month",
      "AC and Wi-Fi included",
      "Food optional",
      "Personal locker",
      "24-hour security",
      "Metro nearby",
    ],
    sections: [
      {
        heading: "What a girls PG costs in Ahmedabad",
        body: [
          "Girls PG rents in Ahmedabad vary a lot with the area, the number of beds per room and whether food is included. Rents commonly sit between about ₹7,000 and ₹12,000 a month for shared rooms in areas such as Gota, Navrangpura and Vastrapur. Single rooms and PGs with all meals included cost more.",
        ],
      },
      {
        heading: "Ways to keep the cost down",
        body: [
          "Choose a shared room (4-sharing or 6-sharing), stay for the full month because the per-night rate drops with longer stays, and skip the meal plan if you can cook or eat out. We keep food optional for that reason.",
        ],
      },
      FOOD_SECTION,
      LOCATION_SECTION,
      SAFETY_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "budget girls PG Ahmedabad",
      "cheap girls PG in Ahmedabad",
      "affordable ladies PG Ahmedabad",
      "girls PG under 10000 Ahmedabad",
      "girls PG rent Ahmedabad per month",
    ],
    faqs: [
      {
        q: "What is the cheapest girls PG option here?",
        a: "A bed in a shared room on a monthly stay, which works out to about ₹8,100–₹12,000 per bed for 30 nights. The exact price depends on the current discount.",
      },
      {
        q: "Is there a security deposit?",
        a: "No deposit for a one-month stay, and none if you pay the full amount upfront. For other stays, message us on WhatsApp for the current terms.",
      },
      {
        q: "Are there hidden charges?",
        a: "Rent covers the bed, AC, Wi-Fi, hot water, locker and kitchen access. The food (tiffin) add-on is optional and extra. Ask us on WhatsApp for anything else before you book.",
      },
      {
        q: "Does a longer stay cost less?",
        a: "Yes. The per-night rate drops automatically for each extra night, with the lowest rate for stays of 27 nights or more.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "girls-pg-with-food-ahmedabad", "girls-pg-without-food-ahmedabad"],
  },
  {
    slug: "girls-pg-vastrapur-bodakdev-ahmedabad",
    ready: true,
    label: "Girls PG near Vastrapur & Bodakdev",
    title: "Girls PG near Vastrapur & Bodakdev, Ahmedabad | Satellite Girls Hostel",
    description:
      "Girls PG a short ride from Vastrapur and Bodakdev, Ahmedabad. Based in Jodhpur Village, Satellite, with AC rooms, Wi-Fi, lockers, 24h security and optional food.",
    h1: "Girls PG near Vastrapur & Bodakdev, Ahmedabad",
    eyebrow: "Girls PG · Near Vastrapur & Bodakdev",
    intro:
      "Working or studying around Vastrapur or Bodakdev? Our girls PG is in Jodhpur Village, Satellite, a short auto or cab ride away. You get a calmer neighbourhood, AC rooms, fast Wi-Fi and 24-hour security, often at a lower rent than PGs on the busiest roads.",
    highlights: [
      "Short ride to Vastrapur and Bodakdev",
      "Girls-only rooms",
      "AC and fast Wi-Fi",
      "Optional food add-on",
      "24-hour security",
      "Metro nearby",
    ],
    sections: [
      {
        heading: "Getting to Vastrapur and Bodakdev",
        body: [
          "We are in Satellite, not in Vastrapur or Bodakdev themselves. Both are a short ride away, and SG Highway is about 5 minutes by car. The metro station is a short walk from us.",
        ],
      },
      LOCATION_SECTION,
      FOOD_SECTION,
      SAFETY_SECTION,
      RULES_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG in Vastrapur",
      "girls PG in Bodakdev",
      "ladies hostel Vastrapur Ahmedabad",
      "girls PG near Vastrapur",
      "girls PG near Bodakdev",
    ],
    faqs: [
      {
        q: "Is the PG in Vastrapur or Bodakdev?",
        a: "No. We are in Jodhpur Village, Satellite, opposite Star Bazaar. Vastrapur and Bodakdev are a short ride from us.",
      },
      {
        q: "How do I get to Vastrapur from the PG?",
        a: "Use an auto, a cab or a two-wheeler. SG Highway is about 5 minutes by car, and the metro station is a short walk.",
      },
      {
        q: "Is food available?",
        a: "Meals are not included. A food (tiffin) add-on is available at extra cost, and there is a self-cooking kitchen.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "girls-pg-prahladnagar-sg-highway", "girls-pg-with-food-ahmedabad"],
  },
  {
    slug: "girls-pg-near-navrangpura-gujarat-university",
    ready: true,
    label: "Girls PG near Navrangpura & Gujarat University",
    title: "Girls PG near Navrangpura, Gujarat University & IIM Ahmedabad | Satellite",
    description:
      "Studying near Navrangpura, Gujarat University or IIM-A? Compare a girls PG in Satellite, Ahmedabad: commute, monthly rent, food options and safety, with AC rooms and 24h security.",
    h1: "Girls PG near Navrangpura & Gujarat University, Ahmedabad",
    eyebrow: "Girls PG · Navrangpura, GU & IIM-A commute",
    intro:
      "Our girls PG is in Satellite, not in Navrangpura, so a daily commute to Gujarat University or IIM Ahmedabad is a few kilometres by auto, cab or the metro. Some students choose Satellite for a quieter street, newer rooms and a lower monthly rent than PGs right beside the campus.",
    highlights: [
      "Satellite, not Navrangpura",
      "Commute by auto, cab or metro",
      "Girls-only rooms",
      "AC and fast Wi-Fi",
      "Optional food add-on",
      "24-hour security",
    ],
    sections: [
      {
        heading: "Is Satellite a good base for Navrangpura and GU?",
        body: [
          "If you want to walk to class, a PG in Navrangpura or near Gujarat University is better. If you are happy with a short commute, Satellite offers a calmer neighbourhood, easy access to SG Highway and the metro, and a rent that is often lower. Check the commute at your own class timings before you decide.",
        ],
      },
      LOCATION_SECTION,
      FOOD_SECTION,
      SAFETY_SECTION,
      RULES_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG near Gujarat University",
      "girls PG in Navrangpura",
      "girls PG near IIM Ahmedabad",
      "ladies hostel Navrangpura",
      "student girls PG Ahmedabad",
    ],
    faqs: [
      {
        q: "Is the PG in Navrangpura?",
        a: "No. We are in Jodhpur Village, Satellite. Navrangpura and Gujarat University are a few kilometres away by auto, cab or metro.",
      },
      {
        q: "Is this a good PG for Gujarat University students?",
        a: "It works if you are fine with a short commute. If you want to walk to campus, a PG in Navrangpura is closer.",
      },
      {
        q: "Is a girls PG in Satellite cheaper than in Navrangpura?",
        a: "Our monthly stay works out to about ₹8,100–₹12,000 per bed. Compare rents on a call, because they vary by room and food plan.",
      },
    ],
    related: ["pg-for-students-ahmedabad", "girls-pg-satellite-ahmedabad", "budget-girls-pg-ahmedabad"],
  },
  {
    slug: "girls-pg-prahladnagar-sg-highway",
    ready: true,
    label: "Girls PG near Prahladnagar & SG Highway",
    title: "Girls PG near Prahladnagar & SG Highway, Ahmedabad | Working Women",
    description:
      "Girls PG for working women near Prahladnagar and SG Highway, Ahmedabad. Based in Satellite, 5 minutes from SG Highway, with AC rooms, Wi-Fi, lockers and 24h security.",
    h1: "Girls PG near Prahladnagar & SG Highway, Ahmedabad",
    eyebrow: "Girls PG · Working Women · SG Highway",
    intro:
      "Joining a company near SG Highway or Prahladnagar? Our girls PG in Satellite is about 5 minutes from SG Highway by car, with AC rooms, fast Wi-Fi for video calls, personal lockers and 24-hour security. Move in with a suitcase and start your month.",
    highlights: [
      "5 min to SG Highway",
      "Girls-only rooms",
      "Wi-Fi for remote work",
      "Optional food add-on",
      "24-hour security",
      "Metro nearby",
    ],
    sections: [
      {
        heading: "A PG for working women",
        body: [
          "Working women usually want a short commute, safe late returns, reliable Wi-Fi and flexible food. We have 24-hour security, a host reachable on WhatsApp, and a kitchen, so a late shift does not mean a missed meal. Tiffin is available as an add-on.",
        ],
      },
      LOCATION_SECTION,
      FOOD_SECTION,
      SAFETY_SECTION,
      RULES_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "PG for working women Ahmedabad",
      "girls PG near SG Highway",
      "girls PG in Prahladnagar",
      "working women hostel Ahmedabad",
      "ladies PG SG Highway",
    ],
    faqs: [
      {
        q: "Is this a PG for working women?",
        a: "Yes. Many of our girls PG guests are working women and new joiners. Stays are flexible, from a few nights to monthly.",
      },
      {
        q: "How far is SG Highway?",
        a: "About 5 minutes by car. The metro station is a short walk from the PG.",
      },
      {
        q: "Can I get food if I return late?",
        a: "There is a kitchen with a gas stove and an induction cooktop, and a food (tiffin) add-on is available at extra cost.",
      },
    ],
    related: ["girls-pg-satellite-ahmedabad", "girls-pg-vastrapur-bodakdev-ahmedabad", "pg-near-isro-ahmedabad"],
  },
  {
    slug: "girls-pg-near-iim-ahmedabad-university",
    ready: true,
    group: "near",
    label: "Girls PG near IIM-A & Ahmedabad University",
    title: "Girls PG near IIM Ahmedabad & Ahmedabad University | Satellite, Ahmedabad",
    description:
      "Girls PG for IIM Ahmedabad and Ahmedabad University students and interns. Based in Satellite, a short ride from Vastrapur and Commerce Six Roads, with AC rooms, CCTV, no curfew and optional food.",
    h1: "Girls PG near IIM Ahmedabad & Ahmedabad University",
    eyebrow: "Girls PG · IIM-A & Ahmedabad University",
    intro:
      "Joining IIM Ahmedabad or Ahmedabad University for a course, a summer internship or a workshop? Our girls PG in Jodhpur Village, Satellite is a short auto or cab ride from both campuses, with AC rooms, CCTV, biometric entry, no curfew and flexible stays from a few nights to monthly.",
    highlights: [
      "Short ride to IIM-A and Ahmedabad University",
      "No curfew, 24h entry",
      "CCTV and biometric entry",
      "Female warden/staff",
      "No deposit for a 1-month stay",
      "Optional food add-on",
    ],
    sections: [
      {
        heading: "How far are IIM-A and Ahmedabad University?",
        body: [
          "We are not on either campus. IIM Ahmedabad in Vastrapur is roughly 3 km away by road, and Ahmedabad University near Commerce Six Roads is roughly 4 km, both about 10 to 20 minutes by auto or cab depending on traffic. These are approximate, so check your maps app for your exact timing.",
        ],
      },
      {
        heading: "Who stays here from these campuses?",
        body: [
          "Visiting students, summer interns, executive-programme participants and short-course attendees often want a safe, flexible base without a long lease. Stays are flexible, and there is no deposit for a one-month stay.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      FOOD_SECTION,
      DEPOSIT_SECTION,
      TRANSPORT_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG near IIM Ahmedabad",
      "PG near Ahmedabad University",
      "girls PG near Vastrapur IIM",
      "PG for IIM interns Ahmedabad",
      "girls PG near Commerce Six Roads",
    ],
    faqs: [
      {
        q: "Is this girls PG near IIM Ahmedabad?",
        a: "It is roughly 3 km away by road in Satellite, about 10 to 20 minutes by auto or cab. It is not walking distance.",
      },
      {
        q: "Is it near Ahmedabad University?",
        a: "Roughly 4 km by road, about 10 to 20 minutes by auto or cab depending on traffic.",
      },
      {
        q: "Can I stay for a short internship or course?",
        a: "Yes. Stays are flexible, from a few nights to monthly, and there is no deposit for a one-month stay.",
      },
      {
        q: "Is it safe to return late from campus?",
        a: "There is no curfew, entry is open 24 hours, and the building has CCTV, biometric or keycard entry and 24-hour security.",
      },
    ],
    related: [
      "girls-pg-satellite-ahmedabad",
      "girls-pg-near-cept-nid-ahmedabad",
      "girls-pg-vastrapur-bodakdev-ahmedabad",
    ],
  },
  {
    slug: "girls-pg-near-cept-nid-ahmedabad",
    ready: true,
    group: "near",
    label: "Girls PG near CEPT, NID & Gujarat University",
    title: "Girls PG near CEPT, NID & Gujarat University, Ahmedabad | Satellite",
    description:
      "Girls PG for CEPT, NID and Gujarat University students. A short ride from Navrangpura and Paldi, with AC rooms, CCTV, no curfew, optional food and a self-cooking kitchen.",
    h1: "Girls PG near CEPT, NID & Gujarat University, Ahmedabad",
    eyebrow: "Girls PG · CEPT, NID & Gujarat University",
    intro:
      "Studying design, architecture or arts at CEPT, NID or Gujarat University? Our girls PG in Satellite gives you a calm, safe base a short ride from University Road, Navrangpura and Paldi, with AC rooms, a self-cooking kitchen and no curfew for late studio nights.",
    highlights: [
      "Studio-night friendly: no curfew",
      "Self-cooking kitchen",
      "CCTV and biometric entry",
      "Female warden/staff",
      "Fast Wi-Fi",
      "No deposit for a 1-month stay",
    ],
    sections: [
      {
        heading: "How far are CEPT, NID and Gujarat University?",
        body: [
          "We are in Satellite, not beside these campuses. CEPT and Gujarat University on University Road are roughly 4 km away by road, and NID in Paldi roughly 6 km, about 15 to 30 minutes by auto, cab or two-wheeler depending on traffic. These are approximate, so test the route at your own class timings.",
        ],
      },
      {
        heading: "Why design and architecture students like flexible PGs",
        body: [
          "Studio work means late nights, material runs and sudden deadlines. With no curfew, 24-hour entry, a kitchen for midnight tea and a reading light at every bed, you can keep your own hours.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      FOOD_SECTION,
      DEPOSIT_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG near CEPT",
      "girls PG near NID Ahmedabad",
      "girls PG near Gujarat University",
      "PG for architecture students Ahmedabad",
      "girls PG near University Road Ahmedabad",
    ],
    faqs: [
      {
        q: "Is this girls PG near CEPT?",
        a: "It is roughly 4 km away by road, about 15 to 30 minutes by auto or cab. It is not walking distance.",
      },
      {
        q: "How far is NID Paldi?",
        a: "Roughly 6 km by road, depending on the route and traffic.",
      },
      {
        q: "Can I come back late after studio work?",
        a: "Yes. There is no curfew and entry is open 24 hours.",
      },
      {
        q: "Can I cook my own food?",
        a: "Yes, there is a self-cooking kitchen with gas, induction, a refrigerator and a kettle. A tiffin add-on is also available at extra cost.",
      },
    ],
    related: [
      "girls-pg-near-iim-ahmedabad-university",
      "girls-pg-satellite-ahmedabad",
      "girls-pg-near-navrangpura-gujarat-university",
    ],
  },
  {
    slug: "girls-pg-near-titanium-shivalik-satellite",
    ready: true,
    group: "near",
    label: "Girls PG near Titanium & Shivalik offices",
    title: "Girls PG near Titanium City Centre, Shivalik Shilp & Prahladnagar Offices | Ahmedabad",
    description:
      "Girls PG for women working at Titanium City Centre, Shivalik Shilp, Prahladnagar and SG Highway offices. Satellite base with CCTV, no curfew, AC rooms, Wi-Fi and optional food.",
    h1: "Girls PG near Titanium, Shivalik & Prahladnagar offices",
    eyebrow: "Girls PG · Working women · Corporate offices",
    intro:
      "Working at an office in Titanium City Centre, Shivalik Shilp, Prahladnagar or along SG Highway? Our girls PG in Jodhpur Village, Satellite is roughly 2 to 3 km from these office hubs, so the commute is a short auto or cab ride, with AC rooms, CCTV, biometric entry and no curfew.",
    highlights: [
      "Short commute to office hubs",
      "No curfew: night shifts OK",
      "CCTV and biometric entry",
      "Female warden/staff",
      "Wi-Fi for remote work",
      "Optional food add-on",
    ],
    sections: [
      {
        heading: "How far are the office areas?",
        body: [
          "Titanium City Centre and the Prahladnagar corporate belt are roughly 2 to 3 km away by road, and Shivalik Shilp near Iscon Cross Roads is roughly 2 to 3 km, usually 10 to 15 minutes by auto or cab. SG Highway is about 5 minutes by car. These are approximate and depend on traffic.",
        ],
      },
      {
        heading: "A PG for working women with changing shifts",
        body: [
          "Office hours, client calls and travel mean irregular timings. With no curfew, 24-hour entry and a kitchen, you are never locked out, and tiffin is available as an add-on if you do not want to cook.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      FOOD_SECTION,
      DEPOSIT_SECTION,
      TRANSPORT_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG near Titanium City Centre",
      "PG near Shivalik Shilp Ahmedabad",
      "girls PG near Prahladnagar",
      "working women PG Ahmedabad",
      "girls PG near SG Highway offices",
    ],
    faqs: [
      {
        q: "Is the PG near Titanium City Centre?",
        a: "Roughly 2 to 3 km away by road in Satellite, usually a 10 to 15 minute auto or cab ride.",
      },
      {
        q: "Can I work night shifts and stay here?",
        a: "Yes. There is no curfew and entry is open 24 hours with biometric or keycard access.",
      },
      {
        q: "Is Wi-Fi good enough for work calls?",
        a: "Yes. The Wi-Fi is fast enough for video calls and remote work, and there is power backup.",
      },
    ],
    related: [
      "girls-pg-prahladnagar-sg-highway",
      "girls-pg-satellite-ahmedabad",
      "girls-pg-vastrapur-bodakdev-ahmedabad",
    ],
  },
  {
    slug: "girls-pg-near-lj-gls-colleges-ahmedabad",
    ready: true,
    group: "near",
    label: "Girls PG near LJ, GLS & nearby colleges",
    title: "Girls PG near LJ University, GLS & Colleges in West Ahmedabad | Satellite",
    description:
      "Girls PG for students of LJ University, GLS and other colleges in west Ahmedabad. Satellite base with AC rooms, CCTV, no curfew, kitchen and optional food, close to SG Highway.",
    h1: "Girls PG near LJ University, GLS & colleges in west Ahmedabad",
    eyebrow: "Girls PG · Student colleges · West Ahmedabad",
    intro:
      "Studying at LJ University, GLS or a college around SG Highway and Ambawadi? Our girls PG in Satellite is a short ride away, with AC rooms, a self-cooking kitchen, CCTV, no curfew and a monthly stay that works out to about ₹8,100–₹12,000 per bed.",
    highlights: [
      "Short ride to colleges",
      "Monthly stay from ~₹8,100",
      "CCTV and biometric entry",
      "No curfew, 24h entry",
      "Self-cooking kitchen",
      "No deposit for a 1-month stay",
    ],
    sections: [
      {
        heading: "How far are LJ and GLS?",
        body: [
          "LJ University near SG Highway is roughly 5 km away by road, and GLS in Ellisbridge roughly 6 to 7 km, about 15 to 30 minutes by auto, cab or two-wheeler depending on traffic. These are approximate, so test the route at your class timings.",
        ],
      },
      {
        heading: "What students usually ask for",
        body: [
          "Students usually want a low monthly cost, safe entry, quiet study space and food flexibility. We keep room rent and food separate, so you pay for meals only if you want them.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      FOOD_SECTION,
      DEPOSIT_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "girls PG near LJ University",
      "girls PG near GLS University",
      "student PG West Ahmedabad",
      "girls PG near Ambawadi",
      "girls hostel for college students Ahmedabad",
    ],
    faqs: [
      {
        q: "Is this girls PG near LJ University?",
        a: "Roughly 5 km away by road, about 15 to 25 minutes by auto or cab depending on traffic.",
      },
      {
        q: "How far is GLS University?",
        a: "Roughly 6 to 7 km by road. Check your maps app at your class timings.",
      },
      {
        q: "Is it affordable for students?",
        a: "A monthly stay works out to about ₹8,100–₹12,000 per bed, food is optional, and no deposit is needed for a one-month stay.",
      },
    ],
    related: [
      "pg-for-students-ahmedabad",
      "girls-pg-near-cept-nid-ahmedabad",
      "budget-girls-pg-ahmedabad",
    ],
  },
  {
    slug: "pg-near-airport-railway-station-ahmedabad",
    ready: true,
    group: "near",
    label: "PG near airport & railway stations",
    title: "PG for Newcomers: Airport, Kalupur & Sabarmati Station to Satellite, Ahmedabad",
    description:
      "Arriving in Ahmedabad by air or train? How to reach our PG in Satellite from the airport, Kalupur and Sabarmati stations, plus flexible stays with 24h entry and no curfew.",
    h1: "PG near the airport & railway stations: arriving in Ahmedabad",
    eyebrow: "Arrival guide · Airport & railway stations",
    intro:
      "Landing at Ahmedabad airport or stepping off a train at Kalupur or Sabarmati? Our PG in Jodhpur Village, Satellite has no curfew and 24-hour entry, so a late flight or delayed train is not a problem. Here is how to reach us and what to expect.",
    highlights: [
      "24h entry, no curfew",
      "Late arrivals welcome",
      "Flexible stays",
      "Girls-only rooms",
      "CCTV and biometric entry",
      "Metro and BRTS nearby",
    ],
    sections: [
      {
        heading: "How do I get here from the airport?",
        body: [
          "Sardar Vallabhbhai Patel International Airport is roughly 15 km from us, about 35 to 45 minutes by cab depending on traffic. Prepaid taxis and app cabs are available at the airport. Tell us your arrival time on WhatsApp and we will tell you the easiest route.",
        ],
      },
      {
        heading: "What about Kalupur and Sabarmati railway stations?",
        body: [
          "Kalupur Railway Station is roughly 10 km away and Sabarmati Junction roughly 12 km, usually 30 to 45 minutes by auto or cab. Autos and cabs are easy to find at both stations.",
        ],
      },
      {
        heading: "Metro and bus",
        body: [
          "The nearest metro station is a short walk from us. Bus and BRTS services run along the main roads in this part of Satellite, so check the nearest stop in your maps app.",
        ],
      },
      SAFETY_SECTION,
      RULES_SECTION,
      DEPOSIT_SECTION,
    ],
    pricing: SHARING_PRICING,
    keywords: [
      "PG near Ahmedabad airport",
      "PG near Kalupur railway station",
      "PG near Sabarmati railway station",
      "stay in Ahmedabad for newcomers",
      "late night check in PG Ahmedabad",
    ],
    faqs: [
      {
        q: "How far is the PG from Ahmedabad airport?",
        a: "Roughly 15 km, about 35 to 45 minutes by cab depending on traffic.",
      },
      {
        q: "Can I arrive late at night?",
        a: "Yes. There is no curfew and entry is open 24 hours. Message us on WhatsApp with your arrival time.",
      },
      {
        q: "How far is Kalupur railway station?",
        a: "Roughly 10 km, usually 30 to 45 minutes by auto or cab.",
      },
      {
        q: "How far is Sabarmati railway station?",
        a: "Roughly 12 km, usually 30 to 45 minutes by auto or cab.",
      },
    ],
    related: [
      "girls-pg-satellite-ahmedabad",
      "pg-near-isro-ahmedabad",
      "hostel-in-ahmedabad",
    ],
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}
