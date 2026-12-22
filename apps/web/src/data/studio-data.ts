// Prices are illustrative until the studio confirms its rate card.
export const STUDIO_DATA = {
  BUSINESS: {
    NAME: "Imran Hair Studio",
    WORDMARK: "Imran",
    WORDMARK_SUBTITLE: "Hair Studio",
    INTERIOR_ALT:
      "Teal styling chairs and illuminated mirrors inside Imran Hair Studio",
    INTRO: "Imran Hair Studio is a unisex salon at Mithanpura Chowk in Muzaffarpur.",
    INTRO_DETAIL:
      "We’re here for your regular trim, a change of colour or bridal makeup. Bring a photo if you have a look in mind.",
    STREET: "Mithanpura Chowk",
    CITY: "Muzaffarpur",
    REGION: "Bihar",
    COUNTRY: "IN",
    PHONE: "+91 99583 67688",
    HOURS: "9 AM – 9 PM",
    HOURS_BY_DAY: [
      { DAY: "Monday", OPEN: 9, CLOSE: 21 },
      { DAY: "Tuesday", OPEN: 9, CLOSE: 21 },
      { DAY: "Wednesday", OPEN: 9, CLOSE: 21 },
      { DAY: "Thursday", OPEN: 9, CLOSE: 21 },
      { DAY: "Friday", OPEN: 9, CLOSE: 21 },
      { DAY: "Saturday", OPEN: 9, CLOSE: 21 },
      { DAY: "Sunday", OPEN: 9, CLOSE: 21 },
    ],
    GOOGLE_LISTING: "https://www.google.com/maps?cid=11132519080766879518",
    GOOGLE_PLACE_ID: "ChIJv21SXwAR7TkRHjdeEB-nfpo",
    LOGO: "/mark.svg",
    INTERIOR: "/images/studio/interior.jpg",
  },
  NAVIGATION: [
    {
      HREF: "/#services",
      LABEL: "Services",
    },
    { HREF: "/bridal", LABEL: "Bridal" },
    {
      HREF: "/gallery",
      LABEL: "Gallery",
    },
    {
      HREF: "/pricing",
      LABEL: "Pricing",
    },
    { HREF: "/offers", LABEL: "Offers" },
    {
      HREF: "/about",
      LABEL: "Studio",
    },
    {
      HREF: "/contact",
      LABEL: "Contact",
    },
  ],
  FOOTER_LINKS: [
    { HREF: "/bridal", LABEL: "Bridal" },
    { HREF: "/offers", LABEL: "Offers" },
    {
      HREF: "/#services",
      LABEL: "Services",
    },
    {
      HREF: "/pricing",
      LABEL: "Services & pricing",
    },
    {
      HREF: "/#reviews",
      LABEL: "Client testimonials",
    },
    { HREF: "/about#stories", LABEL: "Client stories" },
    {
      HREF: "/#finder",
      LABEL: "Service finder",
    },
    {
      HREF: "/#artist",
      LABEL: "Meet the artist",
    },
    {
      HREF: "/about",
      LABEL: "Studio",
    },
    {
      HREF: "/gallery",
      LABEL: "Gallery",
    },
    {
      HREF: "/about#aftercare",
      LABEL: "Styling tips",
    },
    {
      HREF: "/about#prepare",
      LABEL: "Before your visit",
    },
    {
      HREF: "/#faq",
      LABEL: "Common questions",
    },
    {
      HREF: "/#visit",
      LABEL: "Visit",
    },
    { HREF: "/contact", LABEL: "Contact" },
  ],
  HERO: {
    LINES: [
      "Haircuts, colour",
      "and styling at",
      "Imran Hair Studio",
      "in Muzaffarpur.",
    ],
    PHOTOS: [
      "/images/editorial/flowing-hair.webp",
      "/images/editorial/waves.webp",
      "/images/editorial/bridal-makeup.jpg",
    ],
    DELAY_MS: 5000,
  },
  BADGES: [
    {
      ICON: "LOCATION" as const,
      HREF: "#visit",
    },
    {
      ICON: "PHONE" as const,
      TITLE: "Call the studio",
    },
    {
      ICON: "PRICE" as const,
      TITLE: "Service menu",
      DETAIL: "See prices and timings",
      HREF: "/pricing",
    },
    {
      ICON: "WHATSAPP" as const,
      TITLE: "WhatsApp booking",
      DETAIL: "Pick a date and time",
      HREF: "#appointment",
    },
  ],
  ARTIST: {
    NAME: "Imran",
    ROLE: "Founder & hair stylist",
    BIO: "Before he picks up the scissors, Imran asks what you like about your hair and what’s hard to manage. If you usually let it air-dry or tie it back for work, he’ll take that into account when you decide on the length and layers together.",
    CREDENTIALS: "",
    PORTRAITS: [
      {
        SRC: "/images/artist/imran.webp",
        ALT: "Imran wearing a black blazer",
      },
      {
        SRC: "/images/artist/imran-blazer.webp",
        ALT: "Imran in a burgundy blazer with his arms folded",
      },
      {
        SRC: "/images/artist/imran-entrance.webp",
        ALT: "Imran standing by the entrance beside a palm",
      },
      {
        SRC: "/images/artist/imran-mirror.webp",
        ALT: "Imran taking a mirror selfie in a black shirt",
      },
    ],
    INTRO:
      "Show Imran a photo of a cut or colour you like. Point out what caught your eye, whether it’s the length of the fringe or a few lighter strands around the face. He’ll talk you through how it’ll grow out and how to style it at home.",
  },
  REVIEWS: {
    TITLE: "Client testimonials",
    INTRO: "From the first wash after a haircut to the moment your wedding photos arrive, it’s the little details that stay with you.",
    WRITE: "Write a review",
    TESTIMONIALS: [
      {
        name: "Anjali S.",
        service: "Layered haircut",
        text: "I wear my hair up for work, so I asked Imran to keep the front layers long. Monday morning was the real test. I tied it all back without a single clip.",
      },
      {
        name: "Aman K.",
        service: "Fade",
        text: "Showed him an old photo of myself because I never know what to call this cut. He got the fade just right, nice and low around the ears.",
      },
      {
        name: "Sana R.",
        service: "Bridal makeup",
        text: "My foundation usually looks a little grey in photos taken with a flash. When our wedding photos came in, I zoomed straight in on the ones from the stage. My face and neck were the same shade. Such a relief!",
      },
      {
        name: "Rohit M.",
        service: "Beard styling",
        text: "Been growing my beard for months. Asked for a clean neckline and a little off the cheeks. Still got all the length on my chin.",
      },
      {
        name: "Nisha P.",
        service: "Highlights",
        text: "I was torn between two shades of brown right up until we started. We went with the warmer one. Indoors it looks very close to my own colour, then the highlights catch the sun when I step outside.",
      },
      {
        name: "Meera J.",
        service: "Fringe trim",
        text: "My fringe always springs up a bit when it dries. This time, even after washing it at home, it sits right at my eyebrows.",
      },
      {
        name: "Ayesha N.",
        service: "Party makeup",
        text: "Loved the eye makeup. I was a bit shy about asking them to change the lipstick, but they were happy to try a softer pink. That’s the shade I’d pick again.",
      },
      {
        name: "Priya V.",
        service: "Children's haircut",
        text: "My son usually covers his ears as soon as he hears the clippers. They switched to scissors for that bit and he sat through the rest of the haircut quite happily.",
      },
    ],
  },
  TRANSFORMATIONS: [
    {
      SERVICE: "From waves to a sleek finish",
      BEFORE: "/images/work/smoothing-before.webp",
      AFTER: "/images/work/smoothing-after.webp",
    },
  ],
  BOOKING: {
    FINDER_DESCRIPTION:
      "Choose a service, then pick a date and time. Send your request on WhatsApp and we’ll reply to confirm.",
    FORM_DESCRIPTION:
      "Choose a service and your preferred date and time. Send the request on WhatsApp and wait for the studio to confirm a date and time.",
    BANNER_LINES: ["When can", "you come in?"],
    DEFAULT_SERVICE: "a salon appointment",
    REQUEST: "I’d like to book",
    AVAILABILITY: "What times are available?",
    BANNER_IMAGE: "/images/editorial/hero-cutting.jpg",
  },
  PRICING: {
    ALL_CATEGORIES: "All categories",
    NOTICE:
      "Prices and times are illustrative. Ask the studio for a confirmed quote before booking.",
    SEARCH: "Search haircuts, balayage, bridal makeup…",
  },
  CATEGORIES: [
    {
      NAME: "Female Hair Services",
      SLUG: "female-hair",
      IMAGE: "/images/work/curtain-bangs.webp",
      GOAL: "Women’s hair",
      GUIDANCE:
        "Tell us how much length you want to keep. For smoothing treatments, include your hair length and any previous colour or chemical treatments.",
      ITEMS: [
        {
          NAME: "Haircut",
          DESCRIPTION:
            "Choose the length, outline and finish that work with your natural texture and daily routine.",
          PRICE_INR: 499,
          MINUTES: 45,
          IMAGE: "/images/work/face-framing.webp",
        },
        {
          NAME: "Layer Haircut",
          DESCRIPTION:
            "Soft layers add movement while keeping the overall length.",
          PRICE_INR: 599,
          MINUTES: 45,
          IMAGE: "/images/work/copper-layers.webp",
        },
        {
          NAME: "Multi-Layer Haircut",
          DESCRIPTION:
            "Several lengths create more separation and volume through the hair.",
          PRICE_INR: 699,
          MINUTES: 60,
          IMAGE: "/images/work/long-layers.webp",
        },
        {
          NAME: "Butterfly Haircut",
          DESCRIPTION:
            "Short face-framing layers blend into longer, sweeping ends.",
          PRICE_INR: 799,
          MINUTES: 60,
          IMAGE: "/images/work/butterfly-cut.webp",
        },
        {
          NAME: "Step Haircut",
          DESCRIPTION:
            "Distinct tiers create a defined shape with visible changes in length.",
          PRICE_INR: 599,
          MINUTES: 45,
          IMAGE: "/images/work/feathered-layers.webp",
        },
        {
          NAME: "Bob Haircut",
          DESCRIPTION:
            "A tailored cut around the jaw or shoulders, with a blunt or textured edge.",
          PRICE_INR: 699,
          MINUTES: 60,
        },
        {
          NAME: "Kids Haircut",
          DESCRIPTION:
            "A trim or new shape for children, with an easy-to-maintain finish.",
          PRICE_INR: 299,
          MINUTES: 30,
        },
        {
          NAME: "Hair Spa",
          DESCRIPTION:
            "A conditioning session with scalp massage and care for the lengths and ends.",
          PRICE_INR: 799,
          MINUTES: 60,
          IMAGE: "/images/editorial/care.webp",
        },
        {
          NAME: "Hair Smoothening",
          DESCRIPTION:
            "Softens the look of frizz for a smoother, straighter finish.",
          PRICE_INR: 2499,
          MINUTES: 150,
          IMAGE: "/images/work/sleek-lengths.jpg",
        },
        {
          NAME: "Keratin Treatment",
          DESCRIPTION:
            "A smoothing option for a softer finish with less visible frizz.",
          PRICE_INR: 2999,
          MINUTES: 180,
        },
        {
          NAME: "Hair Botox",
          DESCRIPTION:
            "A conditioning treatment for dry or rough lengths, with a focus on shine and softness.",
          PRICE_INR: 2999,
          MINUTES: 150,
        },
        {
          NAME: "Nanoplastia",
          DESCRIPTION:
            "A smoothing and straightening service. Ask your stylist how it suits your hair and color history.",
          PRICE_INR: 3999,
          MINUTES: 180,
        },
        {
          NAME: "Kera-Smoothening",
          DESCRIPTION:
            "Combines smoothing and keratin care for a sleek finish.",
          PRICE_INR: 3499,
          MINUTES: 180,
        },
        {
          NAME: "Olaplex Treatment",
          DESCRIPTION:
            "Bond care for hair that has been lightened, colored or heat styled.",
          PRICE_INR: 1499,
          MINUTES: 60,
          IMAGE: "/images/editorial/care.webp",
        },
      ],
    },
    {
      NAME: "Female Skin Services",
      SLUG: "female-skin",
      IMAGE: "/images/editorial/womens-skin.webp",
      GOAL: "Women’s skin care",
      GUIDANCE:
        "Mention your skin preferences and any upcoming event. For waxing, specify which areas you’d like included in the quote.",
      ITEMS: [
        {
          NAME: "Face De-Tan",
          DESCRIPTION:
            "Facial care focused on the appearance of uneven tone after sun exposure.",
          PRICE_INR: 399,
          MINUTES: 30,
        },
        {
          NAME: "Face Cleanup",
          DESCRIPTION:
            "A shorter skin care session focused on cleansing and gentle exfoliation.",
          PRICE_INR: 499,
          MINUTES: 40,
        },
        {
          NAME: "Facial",
          DESCRIPTION:
            "A full session with cleansing, massage and a mask chosen for your skin.",
          PRICE_INR: 999,
          MINUTES: 60,
        },
        {
          NAME: "Advanced Facial",
          DESCRIPTION:
            "A tailored facial for a specific goal, such as hydration or a more even-looking texture.",
          PRICE_INR: 1499,
          MINUTES: 75,
        },
        {
          NAME: "HydraFacial",
          DESCRIPTION:
            "A device-assisted facial that combines cleansing, exfoliation and hydration.",
          PRICE_INR: 1999,
          MINUTES: 60,
        },
        {
          NAME: "Body Waxing",
          DESCRIPTION:
            "Choose the areas you want waxed and ask about preparation before your appointment.",
          PRICE_INR: 499,
          MINUTES: 45,
        },
      ],
    },
    {
      NAME: "Makeup Services",
      SLUG: "makeup",
      IMAGE: "/images/editorial/makeup.webp",
      GOAL: "Makeup",
      GUIDANCE:
        "Share your event date, outfit and the time you need to be ready. Ask whether hairstyling, lashes and draping are included in your quote.",
      ITEMS: [
        {
          NAME: "Party Makeup",
          DESCRIPTION:
            "Choose a natural glow or a more defined evening look to complement your outfit.",
          PRICE_INR: 1499,
          MINUTES: 60,
        },
        {
          NAME: "Engagement Makeup",
          DESCRIPTION:
            "Coordinate your complexion, eyes and lip color with your outfit and event lighting.",
          PRICE_INR: 3999,
          MINUTES: 90,
        },
        {
          NAME: "Bridal Makeup",
          DESCRIPTION:
            "Plan your wedding look around your ceremony, jewelry and preferred coverage.",
          PRICE_INR: 9999,
          MINUTES: 150,
        },
      ],
    },
    {
      NAME: "Hair Coloring Services",
      SLUG: "hair-coloring",
      IMAGE: "/images/work/ribbon-highlights.webp",
      GOAL: "Hair color",
      GUIDANCE:
        "Send a daylight photo of your current colour and a reference shade. Mention previous dye or henna so your stylist can estimate the work involved.",
      ITEMS: [
        {
          NAME: "Global Hair Color",
          DESCRIPTION: "One all-over shade from roots to ends.",
          PRICE_INR: 1999,
          MINUTES: 120,
          IMAGE: "/images/work/copper-layers.webp",
        },
        {
          NAME: "Hair Highlights",
          DESCRIPTION:
            "Lighten selected strands to add contrast or frame the face.",
          PRICE_INR: 1499,
          MINUTES: 90,
          IMAGE: "/images/work/ribbon-highlights.webp",
        },
        {
          NAME: "Global Hair Color + Highlights",
          DESCRIPTION:
            "Pair a new base shade with lighter strands for extra dimension.",
          PRICE_INR: 3499,
          MINUTES: 180,
          IMAGE: "/images/work/layered-blowout.webp",
        },
        {
          NAME: "Balayage",
          DESCRIPTION:
            "Hand-painted highlights create a soft blend with a natural-looking grow-out.",
          PRICE_INR: 3999,
          MINUTES: 180,
          IMAGE: "/images/work/balayage.webp",
        },
        {
          NAME: "Ombre Hair Color",
          DESCRIPTION: "A gradual shift from deeper roots to lighter ends.",
          PRICE_INR: 2999,
          MINUTES: 150,
          IMAGE: "/images/work/soft-waves.webp",
        },
        {
          NAME: "Root Touch-Up",
          DESCRIPTION:
            "Refresh new growth to match the shade through your lengths.",
          PRICE_INR: 799,
          MINUTES: 60,
        },
      ],
    },
    {
      NAME: "Male Hair Services",
      SLUG: "male-hair",
      IMAGE: "/images/work/quiff.webp",
      GOAL: "Men’s hair & beard",
      GUIDANCE:
        "For a taper, tell us where you want the fade to start. If you’re adding a beard trim, ask for a combined estimate.",
      ITEMS: [
        {
          NAME: "Haircut",
          DESCRIPTION:
            "Choose the length, outline and finish that work with your natural texture and daily routine.",
          PRICE_INR: 199,
          MINUTES: 30,
          IMAGE: "/images/work/taper.webp",
        },
        {
          NAME: "Beard Styling",
          DESCRIPTION:
            "Shape the beard, blend the sides and define the cheek and neckline.",
          PRICE_INR: 149,
          MINUTES: 20,
          IMAGE: "/images/work/beard-shaping.webp",
        },
        {
          NAME: "Shaving",
          DESCRIPTION:
            "A close shave for a clean finish across the cheeks, chin and neck.",
          PRICE_INR: 99,
          MINUTES: 15,
        },
        {
          NAME: "Hair Straightening",
          DESCRIPTION:
            "A straighter finish for wavy or curly hair. Discuss previous chemical treatments with your stylist first.",
          PRICE_INR: 999,
          MINUTES: 90,
          IMAGE: "/images/work/side-swept.webp",
        },
        {
          NAME: "Keratin Treatment",
          DESCRIPTION:
            "A smoothing option for a softer finish with less visible frizz.",
          PRICE_INR: 1499,
          MINUTES: 120,
        },
        {
          NAME: "Hair Botox",
          DESCRIPTION:
            "A conditioning treatment for dry or rough lengths, with a focus on shine and softness.",
          PRICE_INR: 1499,
          MINUTES: 90,
        },
        {
          NAME: "Hair Spa",
          DESCRIPTION:
            "A conditioning session with scalp massage and care for the lengths and ends.",
          PRICE_INR: 499,
          MINUTES: 45,
          IMAGE: "/images/editorial/care.webp",
        },
      ],
    },
    {
      NAME: "Male Skin Services",
      SLUG: "male-skin",
      IMAGE: "/images/editorial/mens-skin.webp",
      GOAL: "Men’s skin care",
      GUIDANCE:
        "Choosing between a cleanup and a facial? Ask which steps are included and how much time to set aside.",
      ITEMS: [
        {
          NAME: "De-Tan",
          DESCRIPTION:
            "A face treatment focused on the appearance of uneven tone after sun exposure.",
          PRICE_INR: 299,
          MINUTES: 25,
        },
        {
          NAME: "Face Cleanup",
          DESCRIPTION:
            "A shorter skin care session focused on cleansing and gentle exfoliation.",
          PRICE_INR: 399,
          MINUTES: 30,
        },
        {
          NAME: "Facial",
          DESCRIPTION:
            "A full session with cleansing, massage and a mask chosen for your skin.",
          PRICE_INR: 699,
          MINUTES: 60,
        },
      ],
    },
  ],
  GALLERY: {
    FEATURED_COUNT: 6,
    PHOTOS: [
      {
        TITLE: "Face-framing layers",
        GROUP: "Cuts",
        SRC: "/images/work/face-framing.webp",
      },
      {
        TITLE: "Soft balayage",
        GROUP: "Colour",
        SRC: "/images/work/balayage.webp",
      },
      {
        TITLE: "Textured taper",
        GROUP: "Cuts",
        SRC: "/images/work/taper.webp",
      },
      {
        TITLE: "Layered blowout",
        GROUP: "Styling",
        SRC: "/images/work/layered-blowout.webp",
      },
      {
        TITLE: "Sleek lengths",
        GROUP: "Styling",
        SRC: "/images/work/sleek-lengths.jpg",
      },
      {
        TITLE: "Sculpted quiff",
        GROUP: "Cuts",
        SRC: "/images/work/quiff.webp",
      },
      {
        TITLE: "Curtain bangs",
        GROUP: "Cuts",
        SRC: "/images/work/curtain-bangs.webp",
      },
      {
        TITLE: "Soft waves",
        GROUP: "Styling",
        SRC: "/images/work/soft-waves.webp",
      },
      {
        TITLE: "Curly fade",
        GROUP: "Cuts",
        SRC: "/images/work/curly-fade.webp",
      },
      {
        TITLE: "Copper layers",
        GROUP: "Colour",
        SRC: "/images/work/copper-layers.webp",
      },
      {
        TITLE: "Long layers",
        GROUP: "Cuts",
        SRC: "/images/work/long-layers.webp",
      },
      {
        TITLE: "Side-swept fringe",
        GROUP: "Styling",
        SRC: "/images/work/side-swept.webp",
      },
      {
        TITLE: "Ribbon highlights",
        GROUP: "Colour",
        SRC: "/images/work/ribbon-highlights.webp",
      },
      {
        TITLE: "Butterfly cut",
        GROUP: "Cuts",
        SRC: "/images/work/butterfly-cut.webp",
      },
      {
        TITLE: "Classic fade",
        GROUP: "Cuts",
        SRC: "/images/work/classic-fade.webp",
      },
      {
        TITLE: "Feathered layers",
        GROUP: "Cuts",
        SRC: "/images/work/feathered-layers.webp",
      },
      {
        TITLE: "Textured fringe",
        GROUP: "Cuts",
        SRC: "/images/work/textured-fringe.webp",
      },
      {
        TITLE: "Beard shaping",
        GROUP: "Grooming",
        SRC: "/images/work/beard-shaping.webp",
      },
      {
        TITLE: "Occasion makeup",
        GROUP: "Makeup",
        SRC: "/images/editorial/makeup.webp",
      },
      {
        TITLE: "Violet highlights",
        GROUP: "Colour",
        SRC: "/images/editorial/violet-highlights.webp",
      },
      {
        TITLE: "Hair care",
        GROUP: "Hair care",
        SRC: "/images/editorial/care.webp",
      },
    ],
  },
  AFTERCARE: [
    {
      TITLE: "Keep your shape",
      TEXT: "Dry your fringe and face-framing layers first. Direct the roots with your fingers while the hair is still damp.",
    },
    {
      TITLE: "Keep colour fresh",
      TEXT: "Wash with lukewarm water and use a colour-safe shampoo. Wear a hat when you’re out in strong sun.",
    },
    {
      TITLE: "Refresh waves",
      TEXT: "Lightly mist flattened sections, twist them around a finger and let them dry before separating the waves.",
    },
  ],
  PREPARATION: [
    "Save a photo of a cut or shade you like. Pick out the details you want to keep.",
    "Think about how much time you want to spend styling your hair each morning.",
    "For colour appointments, note when you last used dye, bleach or henna.",
  ],
  FAQ: [
    {
      QUESTION: "How will I know my appointment is confirmed?",
      ANSWER:
        "Send us the service you want and your preferred date and time on ",
      LINK: "WHATSAPP",
      SUFFIX:
        ". Please wait for our confirmation before you head to the studio.",
    },
    {
      QUESTION: "How much will my appointment cost?",
      ANSWER: "Call ",
      LINK: "PHONE",
      SUFFIX:
        " for an estimate. If you’re booking colour, tell us how long your hair is and which shade you have in mind.",
    },
    {
      QUESTION: "How long will my appointment take?",
      ANSWER:
        "You’ll find an estimated time next to each service on our pricing page. How long it takes depends on your hair, so let us know when you book if you need to leave by a certain time.",
    },
    {
      QUESTION: "How do I change my appointment?",
      ANSWER:
        "Call us or reply in the same WhatsApp chat. Tell us your original appointment time and when you’d like to come in instead.",
    },
  ],
  PAGES: {
    HOME: {
      TITLE: "Imran Hair Studio | Unisex Salon in Muzaffarpur",
      DESCRIPTION:
        "Haircuts, colour and styling at Imran Hair Studio, Mithanpura Chowk, Muzaffarpur. Call or request an appointment on WhatsApp.",
    },
    ABOUT: {
      TITLE: "About Imran Hair Studio | Mithanpura Chowk, Muzaffarpur",
      DESCRIPTION:
        "Meet the team, plan your first salon visit and find hair care tips, directions and contact details for Imran Hair Studio.",
      HEADING: "Inside the studio",
    },
    GALLERY: {
      TITLE: "Style gallery | Imran Hair Studio, Muzaffarpur",
      DESCRIPTION:
        "Explore haircuts, colour, styling and makeup ideas for your next visit to Imran Hair Studio in Mithanpura Chowk.",
      HEADING: "Style gallery",
      IMAGE: "/images/editorial/gallery-waves.jpg",
    },
    PRIVACY: {
      TITLE: "Privacy policy | Imran Hair Studio, Muzaffarpur",
      DESCRIPTION:
        "How Imran Hair Studio handles appointment enquiries, contact details and embedded Google services.",
      HEADING: "Privacy policy",
      UPDATED: "22 December 2026",
    },
    PRICING: {
      TITLE: "Salon services & estimates in Muzaffarpur | Imran Hair Studio",
      DESCRIPTION:
        "Compare haircuts, colouring, skincare and makeup at Mithanpura Chowk. Ask the studio for a current price and appointment length.",
      HEADING: "Services & pricing",
      IMAGE: "/images/editorial/pricing.jpg",
    },
    TERMS: {
      TITLE: "Terms and conditions | Imran Hair Studio, Muzaffarpur",
      DESCRIPTION:
        "Appointment requests, estimates, cancellations and service terms for Imran Hair Studio in Muzaffarpur.",
      HEADING: "Terms and conditions",
      UPDATED: "22 December 2026",
    },
  },
}

export type Photo = (typeof STUDIO_DATA.GALLERY.PHOTOS)[number]
