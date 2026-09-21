export interface Agent {
  name: string;
  tagline: string;
  bio: string;
  phone: string;
  email: string;
  photoUrl: string;
}

export interface Listing {
  address: string;
  price: number;
  beds: number;
  baths: number;
  squareFeet: number;
  description: string;
  imageUrl: string;
}

export interface HeroImage {
  url: string;
  alt: string;
}

export interface Service {
  title: string;
  description: string;
}

export const agent: Agent = {
  name: "Dana Ruiz",
  tagline:
    "Straightforward guidance for buying and selling in Millbrook Valley.",
  bio: "I've spent the last eleven years listing and selling homes across Millbrook Valley, from starter properties to move-up homes. My approach is simple: clear numbers, honest timelines, and paperwork you understand before you sign it. Whether this is a first purchase or a fifth, I'll walk every step with you and answer the questions other agents skip.",
  phone: "(555) 214-8830",
  email: "dana.ruiz@example.com",
  photoUrl:
    "https://images.pexels.com/photos/12421121/pexels-photo-12421121.jpeg?auto=compress&w=960",
};

export const listings: Listing[] = [
  {
    address: "124 Larkspur Court",
    price: 412000,
    beds: 4,
    baths: 2,
    squareFeet: 2400,
    description:
      "Four bedrooms across 2,400 square feet, with an updated kitchen and an open living and dining layout. Fenced rear yard with mature oaks and a covered patio. Two-car garage, cul-de-sac lot, eight minutes to I-40.",
    imageUrl:
      "https://images.unsplash.com/photo-1650674731121-40ba5c71f2fe?q=80&w=2400&auto=format&fit=crop",
  },
  {
    address: "88 Briar Hollow Road",
    price: 349900,
    beds: 3,
    baths: 2,
    squareFeet: 1850,
    description:
      "Three bedrooms, 1,850 square feet, single story with vaulted ceilings in the main living area. New roof in 2023, updated HVAC, and a finished two-car garage. Corner lot with an irrigation system and raised garden beds.",
    imageUrl:
      "https://images.unsplash.com/photo-1706799229607-f5e02ada68c4?q=80&w=2400&auto=format&fit=crop",
  },
  {
    address: "502 Chestnut Ridge Lane",
    price: 468500,
    beds: 5,
    baths: 3,
    squareFeet: 3100,
    description:
      "Five bedrooms and 3,100 square feet across two stories, with a finished walkout basement and a dedicated home office. Primary bedroom suite with a walk-in closet and double vanity. Deck overlooking a wooded half-acre lot.",
    imageUrl:
      "https://images.unsplash.com/photo-1602262439568-5bad466de505?q=80&w=2400&auto=format&fit=crop",
  },
  {
    address: "17 Foxglove Terrace",
    price: 298000,
    beds: 3,
    baths: 1.5,
    squareFeet: 1620,
    description:
      "Three bedrooms, 1.5 baths, 1,620 square feet on a level lot with a detached one-car garage. Original hardwood floors throughout, an updated electrical panel, and a screened-in back porch. Ten-minute drive to the county park and greenway trail.",
    imageUrl:
      "https://images.unsplash.com/photo-1647579350413-a6ada4e480ed?q=80&w=2400&auto=format&fit=crop",
  },
];

export const heroImages: HeroImage[] = [
  {
    url: "https://images.unsplash.com/photo-1592595896616-c37162298647?q=80&w=2400&auto=format&fit=crop",
    alt: "Cream brick cottage-style home with brown shutters, an arched entry, and flower beds lining the front walk",
  },
  {
    url: listings[0].imageUrl,
    alt: "Two-story stone-and-stucco home with a covered front porch and steep gabled roofline",
  },
  {
    url: listings[1].imageUrl,
    alt: "Gray two-story farmhouse with a covered front porch, white railings, and a second-floor balcony",
  },
  {
    url: listings[2].imageUrl,
    alt: "Beige split-level home with an attached two-car garage and a paved driveway",
  },
  {
    url: listings[3].imageUrl,
    alt: "White farmhouse-style two-story home with board-and-batten siding and a three-car garage",
  },
];

export const services: Service[] = [
  {
    title: "Pricing & Valuation",
    description:
      "Recent comparable sales and a clear pricing rationale before anything is listed.",
  },
  {
    title: "Listing Preparation",
    description:
      "Photography, staging guidance, and a pre-inspection plan so there are no surprises.",
  },
  {
    title: "Offers & Negotiation",
    description:
      "Every offer compared line by line, terms and contingencies included.",
  },
  {
    title: "Closing Support",
    description:
      "Inspection, appraisal, and paperwork managed through to closing day.",
  },
];
