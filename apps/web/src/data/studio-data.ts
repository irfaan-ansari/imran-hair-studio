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
      "We’re here for your regular trim, a change of colour or bridal makeup. If you’re unsure what to choose, your stylist can talk you through a few options.",
    STREET: "Mithanpura Chowk",
    CITY: "Muzaffarpur",
    REGION: "Bihar",
    COUNTRY: "IN",
    PHONE: "+91 91172 11351",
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
      HREF: "/services",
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
      HREF: "/services",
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
      "If you’re thinking about a fringe, Imran can show you where it would sit once your hair dries. He’ll suggest a length that suits your natural texture and explain how to style it as it grows out.",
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
      "We’ll confirm your appointment on WhatsApp.",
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
            "We trim the ends or reshape your cut to suit the way your hair falls. If you wear a ponytail most days, we can leave the front long enough to tie back.",
          PRICE_INR: 499,
          MINUTES: 45,
          IMAGE: "/images/work/face-framing.webp",
        },
        {
          NAME: "Layer Haircut",
          DESCRIPTION:
            "Soft, blended layers take some weight out of the ends so your hair moves more freely. You can keep the length you’ve grown while giving the cut a lighter shape.",
          PRICE_INR: 599,
          MINUTES: 45,
          IMAGE: "/images/work/copper-layers.webp",
        },
        {
          NAME: "Multi-Layer Haircut",
          DESCRIPTION:
            "We cut layers at several lengths through the crown and sides. This gives thick hair more shape and helps waves stand out when they tend to fall flat under their own weight.",
          PRICE_INR: 699,
          MINUTES: 60,
          IMAGE: "/images/work/long-layers.webp",
        },
        {
          NAME: "Butterfly Haircut",
          DESCRIPTION:
            "Shorter layers sweep back from your face and blend into longer ends. A butterfly cut gives you the look of shorter hair at the front while keeping the length at the back.",
          PRICE_INR: 799,
          MINUTES: 60,
          IMAGE: "/images/work/butterfly-cut.webp",
        },
        {
          NAME: "Step Haircut",
          DESCRIPTION:
            "A step cut leaves a visible gap between each tier of hair. It gives long, thick hair a more defined outline, especially when you wear it loose.",
          PRICE_INR: 599,
          MINUTES: 45,
          IMAGE: "/images/services/step-cut.jpg",
        },
        {
          NAME: "Bob Haircut",
          DESCRIPTION:
            "A bob sits anywhere from your jaw to your shoulders. A blunt edge makes fine ends look fuller, while a little texture softens the outline.",
          PRICE_INR: 699,
          MINUTES: 60,
          IMAGE: "/images/services/bob-cut.jpg",
        },
        {
          NAME: "Kids Haircut",
          DESCRIPTION:
            "We trim your child’s fringe or reshape the whole cut around their usual routine. For school, we can keep hair out of their eyes and leave enough length for plaits.",
          PRICE_INR: 299,
          MINUTES: 30,
          IMAGE: "/images/services/kids-cut.jpg",
        },
        {
          NAME: "Hair Spa",
          DESCRIPTION:
            "A hair spa combines a scalp massage with deep conditioning for dry lengths and ends. If your hair tangles after washing, the extra conditioning can make it easier to comb through.",
          PRICE_INR: 799,
          MINUTES: 60,
          IMAGE: "/images/services/womens-hair-spa.jpg",
        },
        {
          NAME: "Hair Smoothening",
          DESCRIPTION:
            "Hair smoothening relaxes waves and reduces visible frizz for a straighter finish. It can save you time if you usually blow-dry your hair straight after every wash.",
          PRICE_INR: 2499,
          MINUTES: 150,
          IMAGE: "/images/work/sleek-lengths.jpg",
        },
        {
          NAME: "Keratin Treatment",
          DESCRIPTION:
            "A keratin treatment smooths frizz and can make your hair easier to brush and blow-dry. If you want to keep some of your natural wave, tell us before we start.",
          PRICE_INR: 2999,
          MINUTES: 180,
          IMAGE: "/images/services/womens-keratin.jpg",
        },
        {
          NAME: "Hair Botox",
          DESCRIPTION:
            "Hair Botox is a deep conditioning treatment for rough, dry hair. It can soften brittle ends and bring back some shine after frequent heat styling.",
          PRICE_INR: 2999,
          MINUTES: 150,
          IMAGE: "/images/services/womens-hair-botox.jpg",
        },
        {
          NAME: "Nanoplastia",
          DESCRIPTION:
            "Nanoplastia smooths and straightens wavy or curly hair, which can cut down on daily flat ironing. Tell us about previous colour or chemical treatments so we can check whether it suits your hair.",
          PRICE_INR: 3999,
          MINUTES: 180,
          IMAGE: "/images/services/nanoplastia.jpg",
        },
        {
          NAME: "Kera-Smoothening",
          DESCRIPTION:
            "Kera-smoothening combines hair smoothening with keratin care. If your hair tends to puff up as it dries, this combination can help it lie flatter and feel softer.",
          PRICE_INR: 3499,
          MINUTES: 180,
          IMAGE: "/images/services/kera-smoothening.jpg",
        },
        {
          NAME: "Olaplex Treatment",
          DESCRIPTION:
            "Olaplex is a bond-building treatment for hair weakened by bleach, colour or heat styling. It can help reduce breakage if you’ve noticed short strands snapping off when you brush.",
          PRICE_INR: 1499,
          MINUTES: 60,
          IMAGE: "/images/services/olaplex.jpg",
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
            "This facial treatment focuses on patches of uneven tan after time in the sun. It can help your face look more even in tone, especially across the forehead and cheeks.",
          PRICE_INR: 399,
          MINUTES: 30,
          IMAGE: "/images/services/womens-de-tan.jpg",
        },
        {
          NAME: "Face Cleanup",
          DESCRIPTION:
            "We cleanse your face and gently exfoliate to lift away surface oil and dead skin. A cleanup is a shorter option when your skin feels rough or looks dull.",
          PRICE_INR: 499,
          MINUTES: 40,
          IMAGE: "/images/services/womens-cleanup.jpg",
        },
        {
          NAME: "Facial",
          DESCRIPTION:
            "We cleanse and massage your face, then apply a mask chosen for your skin. If your cheeks feel dry after washing, a hydrating mask can help them feel softer.",
          PRICE_INR: 999,
          MINUTES: 60,
          IMAGE: "/images/services/womens-facial.jpg",
        },
        {
          NAME: "Advanced Facial",
          DESCRIPTION:
            "We tailor the facial to a specific concern, such as dry patches or uneven texture. That lets us focus on the areas where your skin feels tight or makeup tends to catch.",
          PRICE_INR: 1499,
          MINUTES: 75,
          IMAGE: "/images/services/advanced-facial.jpg",
        },
        {
          NAME: "HydraFacial",
          DESCRIPTION:
            "A HydraFacial uses a handheld device to cleanse and exfoliate while applying hydrating serums. It can leave rough areas feeling smoother and dry skin feeling more comfortable.",
          PRICE_INR: 1999,
          MINUTES: 60,
          IMAGE: "/images/services/hydrafacial.jpg",
        },
        {
          NAME: "Body Waxing",
          DESCRIPTION:
            "Waxing removes hair from the root, so the area usually stays smooth for longer than it does after shaving. Tell us which areas you want waxed for a price and preparation advice.",
          PRICE_INR: 499,
          MINUTES: 45,
          IMAGE: "/images/services/waxing.jpg",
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
            "We match your makeup to your outfit and the occasion. You can keep the base light for a daytime party or choose more defined eyes for an evening reception.",
          PRICE_INR: 1499,
          MINUTES: 60,
          IMAGE: "/images/services/party-makeup.jpg",
        },
        {
          NAME: "Engagement Makeup",
          DESCRIPTION:
            "For your engagement, we choose foundation, eye makeup and lip colour around your outfit and venue lighting. That helps the shades you like in the mirror come through in your photos.",
          PRICE_INR: 3999,
          MINUTES: 90,
          IMAGE: "/images/services/engagement-makeup.jpg",
        },
        {
          NAME: "Bridal Makeup",
          DESCRIPTION:
            "We plan your wedding makeup around your ceremony and jewellery. You choose how much coverage feels comfortable and which features you’d like to stand out in close-up photos.",
          PRICE_INR: 9999,
          MINUTES: 150,
          IMAGE: "/images/services/bridal-makeup.jpg",
        },
      ],
    },
    {
      NAME: "Hair Coloring Services",
      SLUG: "hair-coloring",
      IMAGE: "/images/work/ribbon-highlights.webp",
      GOAL: "Hair color",
      GUIDANCE:
        "Your stylist can suggest shades that work with your current colour. Let us know if you’ve used dye or henna so we can explain what’s possible and estimate the cost.",
      ITEMS: [
        {
          NAME: "Global Hair Color",
          DESCRIPTION:
            "We apply one shade from roots to ends. All-over hair colour works well if you want a new shade throughout or want to even out colour that’s faded in places.",
          PRICE_INR: 1999,
          MINUTES: 120,
          IMAGE: "/images/services/global-colour.jpg",
        },
        {
          NAME: "Hair Highlights",
          DESCRIPTION:
            "We lighten selected strands so your base colour still shows through. A few highlights around the face can brighten the front, while highlights throughout bring out the shape of your layers.",
          PRICE_INR: 1499,
          MINUTES: 90,
          IMAGE: "/images/work/ribbon-highlights.webp",
        },
        {
          NAME: "Global Hair Color + Highlights",
          DESCRIPTION:
            "We change your overall hair colour and add lighter strands through it. You can try a new base shade and still see the contrast between individual waves or layers.",
          PRICE_INR: 3499,
          MINUTES: 180,
          IMAGE: "/images/services/global-highlights.jpg",
        },
        {
          NAME: "Balayage",
          DESCRIPTION:
            "We paint highlights by hand, blending them into your base colour at different heights. The softer line at the roots makes regrowth less noticeable between appointments.",
          PRICE_INR: 3999,
          MINUTES: 180,
          IMAGE: "/images/work/balayage.webp",
        },
        {
          NAME: "Ombre Hair Color",
          DESCRIPTION:
            "Ombré hair colour fades gradually from darker roots to lighter ends. It puts the biggest change near the tips, so you can keep the shade you like around your face.",
          PRICE_INR: 2999,
          MINUTES: 150,
          IMAGE: "/images/services/ombre.jpg",
        },
        {
          NAME: "Root Touch-Up",
          DESCRIPTION:
            "We colour just the new growth to match the rest of your hair. A root touch-up blends visible greys or a contrasting root line while leaving the lengths alone.",
          PRICE_INR: 799,
          MINUTES: 60,
          IMAGE: "/images/services/root-touch-up.jpg",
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
            "We shape the back and sides and adjust the length on top to suit how you style it. Choose a taper for a subtle blend or a fade for a sharper contrast.",
          PRICE_INR: 199,
          MINUTES: 30,
          IMAGE: "/images/work/taper.webp",
        },
        {
          NAME: "Beard Styling",
          DESCRIPTION:
            "We trim your beard, blend the sides and tidy the cheek line and neckline. If you’re growing it out, we can keep the length at your chin while cleaning up the edges.",
          PRICE_INR: 149,
          MINUTES: 20,
          IMAGE: "/images/work/beard-shaping.webp",
        },
        {
          NAME: "Shaving",
          DESCRIPTION:
            "A close razor shave removes stubble from your cheeks, chin and neck. It gives you a smooth finish, including along the jaw where stray hairs can be hard to reach.",
          PRICE_INR: 99,
          MINUTES: 15,
          IMAGE: "/images/services/shaving.jpg",
        },
        {
          NAME: "Hair Straightening",
          DESCRIPTION:
            "Hair straightening relaxes waves or curls so longer sections sit flatter and are easier to comb into place. Let your stylist know about any previous chemical treatments first.",
          PRICE_INR: 999,
          MINUTES: 90,
          IMAGE: "/images/services/mens-straightening.jpg",
        },
        {
          NAME: "Keratin Treatment",
          DESCRIPTION:
            "Keratin helps smooth frizz through the longer hair on top. It can make a side part or swept-back style easier to manage when your hair puffs up as it dries.",
          PRICE_INR: 1499,
          MINUTES: 120,
          IMAGE: "/images/services/mens-keratin.jpg",
        },
        {
          NAME: "Hair Botox",
          DESCRIPTION:
            "Hair Botox conditions dry, coarse strands so they feel softer and look shinier. It’s useful if the longer hair on top feels rough after regular blow-drying.",
          PRICE_INR: 1499,
          MINUTES: 90,
          IMAGE: "/images/services/mens-hair-botox.jpg",
        },
        {
          NAME: "Hair Spa",
          DESCRIPTION:
            "A hair spa combines a scalp massage with conditioning through the ends. It can soften hair that feels stiff or dry and make it easier to style after washing.",
          PRICE_INR: 499,
          MINUTES: 45,
          IMAGE: "/images/services/mens-hair-spa.jpg",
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
            "If you’ve shaved off a beard and noticed a tan line, a de-tan facial can help the exposed areas of your face look more even in tone.",
          PRICE_INR: 299,
          MINUTES: 25,
          IMAGE: "/images/services/mens-de-tan.jpg",
        },
        {
          NAME: "Face Cleanup",
          DESCRIPTION:
            "We wash away excess oil and gently exfoliate rough areas. A cleanup takes about half an hour, so you can fit it in alongside a haircut.",
          PRICE_INR: 399,
          MINUTES: 30,
          IMAGE: "/images/services/mens-cleanup.jpg",
        },
        {
          NAME: "Facial",
          DESCRIPTION:
            "A men’s facial includes cleansing, a face massage and a mask suited to your skin. If your cheeks feel dry but your forehead gets oily, we can choose products to suit each area.",
          PRICE_INR: 699,
          MINUTES: 60,
          IMAGE: "/images/services/mens-facial.jpg",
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
    "Think about what you like about your current cut or colour and what you’d change.",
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
