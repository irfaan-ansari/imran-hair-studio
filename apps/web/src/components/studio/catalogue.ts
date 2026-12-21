export const categories = [
  {
    audience: "Male Services",
    name: "Male Hair Services",
    slug: "male-hair",
    image: "/services/male-hair.jpg",
    goal: "Men’s hair & beard",
    items: [
      "Haircut",
      "Beard Styling",
      "Shaving",
      "Hair Straightening",
      "Keratin Treatment",
      "Hair Botox",
      "Hair Spa",
    ],
  },
  {
    audience: "Male Services",
    name: "Male Skin Services",
    slug: "male-skin",
    image: "/services/male-skin.jpg",
    goal: "Men’s skin care",
    items: ["De-Tan", "Face Cleanup", "Facial"],
  },
  {
    audience: "Female Services",
    name: "Female Hair Services",
    slug: "female-hair",
    image: "/services/female-hair.jpg",
    goal: "Women’s hair",
    items: [
      "Haircut",
      "Layer Haircut",
      "Multi-Layer Haircut",
      "Butterfly Haircut",
      "Step Haircut",
      "Bob Haircut",
      "Kids Haircut",
      "Hair Spa",
      "Hair Smoothening",
      "Keratin Treatment",
      "Hair Botox",
      "Nanoplastia",
      "Kera-Smoothening",
      "Olaplex Treatment",
    ],
  },
  {
    audience: "Female Services",
    name: "Female Skin Services",
    slug: "female-skin",
    image: "/services/female-skin.jpg",
    goal: "Women’s skin care",
    items: [
      "Face De-Tan",
      "Face Cleanup",
      "Facial",
      "Advanced Facial",
      "HydraFacial",
      "Body Waxing",
    ],
  },
  {
    audience: "Female Services",
    name: "Makeup Services",
    slug: "makeup",
    image: "/services/makeup.jpg",
    goal: "Makeup",
    items: ["Party Makeup", "Engagement Makeup", "Bridal Makeup"],
  },
  {
    audience: "Female Services",
    name: "Hair Coloring Services",
    slug: "hair-coloring",
    image: "/services/color.jpg",
    goal: "Hair color",
    items: [
      "Global Hair Color",
      "Hair Highlights",
      "Global Hair Color + Highlights",
      "Balayage",
      "Ombre Hair Color",
      "Root Touch-Up",
    ],
  },
]

export type Category = (typeof categories)[number]
export type Choice = { category: Category; service: string }
export type ChoiceProps = {
  choice: Choice
  onChoiceChange: (choice: Choice) => void
}
