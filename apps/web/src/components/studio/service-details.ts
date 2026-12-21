export const details: Record<string, string> = {
  Haircut:
    "Choose the length, outline and finish that work with your natural texture and daily routine.",
  "Beard Styling":
    "Shape the beard, blend the sides and define the cheek and neckline.",
  Shaving: "A close shave for a clean finish across the cheeks, chin and neck.",
  "Hair Straightening":
    "A straighter finish for wavy or curly hair. Discuss previous chemical treatments with your stylist first.",
  "Keratin Treatment":
    "A smoothing option for a softer finish with less visible frizz.",
  "Hair Botox":
    "A conditioning treatment for dry or rough lengths, with a focus on shine and softness.",
  "Hair Spa":
    "A conditioning session with scalp massage and care for the lengths and ends.",
  "De-Tan":
    "A face treatment focused on the appearance of uneven tone after sun exposure.",
  "Face Cleanup":
    "A shorter skin care session focused on cleansing and gentle exfoliation.",
  Facial:
    "A full session with cleansing, massage and a mask chosen for your skin.",
  "Layer Haircut": "Soft layers add movement while keeping the overall length.",
  "Multi-Layer Haircut":
    "Several lengths create more separation and volume through the hair.",
  "Butterfly Haircut":
    "Short face-framing layers blend into longer, sweeping ends.",
  "Step Haircut":
    "Distinct tiers create a defined shape with visible changes in length.",
  "Bob Haircut":
    "A tailored cut around the jaw or shoulders, with a blunt or textured edge.",
  "Kids Haircut":
    "A trim or new shape for children, with an easy-to-maintain finish.",
  "Hair Smoothening":
    "Softens the look of frizz for a smoother, straighter finish.",
  Nanoplastia:
    "A smoothing and straightening service. Ask your stylist how it suits your hair and color history.",
  "Kera-Smoothening": "Combines smoothing and keratin care for a sleek finish.",
  "Olaplex Treatment":
    "Bond care for hair that has been lightened, colored or heat styled.",
  "Face De-Tan":
    "Facial care focused on the appearance of uneven tone after sun exposure.",
  "Advanced Facial":
    "A tailored facial for a specific goal, such as hydration or a more even-looking texture.",
  HydraFacial:
    "A device-assisted facial that combines cleansing, exfoliation and hydration.",
  "Body Waxing":
    "Choose the areas you want waxed and ask about preparation before your appointment.",
  "Party Makeup":
    "Choose a natural glow or a more defined evening look to complement your outfit.",
  "Engagement Makeup":
    "Coordinate your complexion, eyes and lip color with your outfit and event lighting.",
  "Bridal Makeup":
    "Plan your wedding look around your ceremony, jewelry and preferred coverage.",
  "Global Hair Color": "One all-over shade from roots to ends.",
  "Hair Highlights":
    "Lighten selected strands to add contrast or frame the face.",
  "Global Hair Color + Highlights":
    "Pair a new base shade with lighter strands for extra dimension.",
  Balayage:
    "Hand-painted highlights create a soft blend with a natural-looking grow-out.",
  "Ombre Hair Color": "A gradual shift from deeper roots to lighter ends.",
  "Root Touch-Up":
    "Refresh new growth to match the shade through your lengths.",
}

// Services without their own photo use the category banner.
export const serviceImages: Partial<
  Record<string, Partial<Record<string, string>>>
> = {
  "male-hair": { Haircut: "/taper.webp", "Hair Spa": "/care.webp" },
  "female-hair": {
    "Layer Haircut": "/waves.webp",
    "Hair Smoothening": "/hair.png",
    "Hair Spa": "/care.webp",
    "Olaplex Treatment": "/care.webp",
  },
  "hair-coloring": {
    "Global Hair Color": "/colour.webp",
    "Hair Highlights": "/waves.webp",
    "Root Touch-Up": "/colour.webp",
  },
}
