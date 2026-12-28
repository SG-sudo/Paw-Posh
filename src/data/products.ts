export type PageRoute = 'home' | 'shop' | 'about' | 'contact';

export type CategorySlug =
  | 'All'
  | 'Dogs'
  | 'Cats'
  | 'Food & Treats'
  | 'Toys'
  | 'Beds'
  | 'Grooming';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Exclude<CategorySlug, 'All'>;
  tags: string[];
  rating: number;
  reviewCount: number;
  bestSeller: boolean;
  img: string;
  desc: string;
  details: string[];
  variants?: string[];
  careNote: string;
}

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'All'>;
  title: string;
  description: string;
  img: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  img: string;
  alt: string;
  caption: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  pet: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VetServiceItem {
  id: string;
  title: string;
  duration: string;
  priceLabel: string;
  description: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  img: string;
  qty: number;
  variant?: string;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrA-vACDlRJ71l_bJKm_mTmhx1GhIszf9NkmCr2gZSEZC2iGzuTOE7G15GX5bbkXOa4mDspbQD0BdXPMv9Y--v6Iv46vrjz6pOq8VvDDQovHF72HmNEpC0t5q9PYrW1lXhGKD5U5oHjet7adUkjtfLRpWdI7U1Dw8_ekfQH5-Et8cMvO3G6C0z8CnRbFRyYYhMUQvfkmKmw6DNDNSA11HVmvesezYpQNm6D2Dmp6R-veAL71';

export const TREAT_BAR_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCgE1eEhXqkrctl3GYnWlBBIkTmmJBTgp3BqI2GQ6-aq47ehsPLGr0rP98ac5wGh0ZgUb3SRavvlhsnixcuLloYOJKwUgTRMwB0mzEDLntJGxMnSvGUgOkQIi_RAhZWXr-pzGjL2P3CqgvnXfHw_9xeGZKLatXH1XOt45N73cDaWICdrnGkw0IKJKnpmkXIysQZqqZuSwrbZzo7EM0CVlUamo2-K8hcXemcZKEAEnjpUCQHYtBiOBDX3NmpKQ';

export const GROOMING_STUDIO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCSO64mdf_BNQNFO1Flu_jPOb8a1ATtgl365GjKnowMofDAUvzCyHfNTPo5zo60udSSLSUhYiEahk_uzSwWgtmQdQ7Bo5ykXqX1EbQ1dWJxhLobx_JtOMP9CkFSTCQFdtI7HU2lEE2BwUqttsU0Sr8TwGySWLyegCj4ACEjYnkIt2ubbga4oeUqMxbDHKU6rOTkp9hvjvkvmTumBHP6ZIzrRYqo7sXZjpAeZPxZH8LlTEBqibfJz7WeSXQ0yZN4RkeAvA';

export const VET_CLINIC_IMAGE = '/src/assets/images/vet_care_clinic_1798495893189.jpg';
export const COMMUNITY_IMAGE = '/src/assets/images/community_adoption_day_1798495892451.jpg';

const LEATHER_COLLAR_IMAGE = '/src/assets/images/prod_leather_collar_1798495890631.jpg';
const SISAL_SCRATCHER_IMAGE = '/src/assets/images/prod_sisal_scratcher_1798495893430.jpg';
const ROPE_TOY_IMAGE = '/src/assets/images/prod_rope_toy_1798495892838.jpg';
const OAT_SHAMPOO_IMAGE = '/src/assets/images/prod_oat_shampoo_1798495892333.jpg';
const FOOD_TREATS_CATEGORY_IMAGE = '/src/assets/images/cat_food_treats_1798496839442.jpg';
const CRUNCH_BITES_IMAGE = '/src/assets/images/prod_crunch_bites_1798496841032.jpg';
const SALMON_BITES_IMAGE = '/src/assets/images/prod_salmon_bites_1798496839652.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'Dogs',
    title: 'Dog Essentials',
    description: 'Crafted leather collars, adventure leashes, and ceramic dining bowls.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAfv8ZKKFR0F7-1NwIOVPLmR5V_qq2DL7kJ1G3gg7-769FOWG3z5NTPOw5bGoq_lTGs5V2DEDkfkPu4QouisLSQWv3wuLy5DPm4ytEyj8J8xE18vrq55ZJjovd-mg6fY2LmgFggz85PLhsXCgiz2H4zNLMu8IlpH0hh6zMYS-_fWNY1seBUdPorC259w3KgLpScSRtD4_8VH-AhxBCV1zS48purVpFZZUtXkWQ9CO9hltmVDqFr1o05CRIt',
    alt: 'Handcrafted leather collar and braided leash for dogs',
  },
  {
    slug: 'Cats',
    title: 'Cat Essentials',
    description: 'Whisker-friendly bowls, sisal scratchers, and sunlit perch accessories.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBpT1Aluo2fZa7w9bHd9kJWmFuFo2z7v71rnuayrmAgGhHnv-OVdEERJXkpUwmbXDWHOoAN18ebsEtL8C2JA1ldr6SCuNb_D9RCGMMp62ESQFbI3rZUmwf38VMuhrHfVUWJntRpj4Wp4wTWo2L5UV0kDY7pj3X8PhYx1lRPfm3HTGB9hCuk32gTVXcupjNeTrIsYaT7lJucDWf41iqlrbmPiXNDf-7or0kXppfCQHrCtIpZ6x6bpF83225_',
    alt: 'Ceramic cat bowl and natural sisal scratcher',
  },
  {
    slug: 'Food & Treats',
    title: 'Pet Food & Treats',
    description: 'Small-batch oven-baked biscuits, freeze-dried salmon, and whole nutrition.',
    img: FOOD_TREATS_CATEGORY_IMAGE,
    alt: 'Artisan pet treats in glass jars and kraft pouches',
  },
  {
    slug: 'Toys',
    title: 'Toys & Play',
    description: 'Organic cotton ropes, plush woodland pals, and interactive feather wands.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0zdq3Tkyq8I3naKYJcGtFH3RADdvGoU9GLQGSNkooeQmZ8D6a0oGfkWurO1Ib9H4nPs5SiWoEB2czRQdWzC4kgkiRPn7whX8p10RFbfSvsaGU6NuViev5lEN1fy12b-ycECOyMB2cBPGyN3osn0v9fiF1a2sX7Kq_P5jbLd8YWGXBWsUOnpsA-5kpIAu0excYRgS6qW6CX1AXHSfJlRjlEzXI7Qp_eGeoT786Rw1RiNLvSQs9kA',
    alt: 'Organic cotton rope toys and wooden feather wand',
  },
  {
    slug: 'Beds',
    title: 'Beds & Comfort',
    description: 'Orthopedic bolster beds, boucle clouds, and machine-washable linen throws.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBiAodKmWoVirRpSASAdCLXzYvYo0E25RVRtPh4smHCfoIZuDpF_DhNX1rr-_wMueCP5zQu7dmGWA_0Q6ldQVlIX1fibk47cBJzHiKIOaOBQm4zjUK3lysMfNuThsneSWjoXC6jk0fe_kh7EZ6ti35bMH2gZLmMF-4svfg423aRLQunUmvXE3suoGEJ-KDNbDupc8NSFro0Xmbxr_Jfs7SMAyWvcoEHsSGuLFJ5uXPakA6ifGs',
    alt: 'Oatmeal linen bolster dog bed in a cozy corner',
  },
  {
    slug: 'Grooming',
    title: 'Grooming Care',
    description: 'Gentle oat & chamomile washes, wooden pin brushes, and conditioning mists.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCPo8XVFE_fDORQQote2WA24880BHZEMVs91ikG0c7XIHSL1ynkvWQwPF7erQ8lbD-a_VKrIQBRITf0PvHYHmbGICbxg8VYlGAqoTWSj6-4FRGoZPfdRgKhPCMVkCZdSAZC6t4zxBFx9b5bgexV2efiOyOFLA2rJik-BSMFwm2TunUVIadtStRsGxERq3jI2tF3-Dgv4AKxODeDQPA2R2Fu-YgyPFMHKunOGQLhB6B2FSusHHq5',
    alt: 'Amber glass botanical pet shampoo and wooden brush',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'plush-bed',
    name: 'PoshPaw Plush Bed',
    price: 3499,
    category: 'Beds',
    tags: ['Dogs', 'Cats', 'Beds'],
    rating: 4.9,
    reviewCount: 64,
    bestSeller: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDeOxdPsS6zFhJvJazrkNazUY3dGwG5qUqKxpfOPFDypCZupZFTZnLs35kif3RqHZqoOaa_Rb8JxooiVE27brb0Mn_zqQ4aD025BnvR7suoELOQKvCUL5Lu04xLR8hwWHPaSVnnB22aEYIfqOpQO5frJB0gCAk-N40yS1lKNAK130stbd_c_qCSDiY3CC_wbgL8Ae1AvCjvDCiVZDE6vF_DOg-QIksPQzY44mzH0UnCeG2Wbr1mbm0',
    desc: 'Cloud-soft bolster bed with washable oatmeal linen cover.',
    details: [
      'Supportive orthopedic memory-foam base for restful joints',
      'Heavyweight Belgian-style oatmeal linen cover unzips cleanly',
      'Non-slip canvas underside keeps the bed steady on wood floors',
    ],
    variants: ['Small (24")', 'Medium (32")', 'Large (40")'],
    careNote: 'Machine wash outer cover cold on gentle cycle; line dry.',
  },
  {
    id: 'crunch-bites',
    name: 'WildPaw Crunch Bites',
    price: 549,
    category: 'Food & Treats',
    tags: ['Dogs', 'Food & Treats'],
    rating: 4.8,
    reviewCount: 48,
    bestSeller: true,
    img: CRUNCH_BITES_IMAGE,
    desc: 'Oven-baked pumpkin, oat, and peanut butter heart biscuits.',
    details: [
      'Baked fresh weekly in small batches for our Kasba Treat Bar',
      'Zero wheat, corn, artificial preservatives, or added sugars',
      'Crisp heart-shaped bite easily snaps in half for training',
    ],
    variants: ['225g Kraft Pouch', '450g Glass Jar'],
    careNote: 'Store sealed in a cool, dry pantry for up to 6 weeks.',
  },
  {
    id: 'whisker-bowl',
    name: 'Velvet Whisker Bowl',
    price: 1199,
    category: 'Cats',
    tags: ['Cats', 'Dogs'],
    rating: 4.9,
    reviewCount: 52,
    bestSeller: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDIEWuOgiRrWccR44jHDYe6OaPIsG31sPDyVan8r3ZvXeYWtfg-SqBbvAtBlHIyILv2obonMW7egrQo_3kmeQeebbBITeW5Hu2Z7V-P7GFBTeXnd2KT31ZUh0CN3cN7bF6XN4cr5Y6Qx2ISoD-c86AXxIDfdV8lscAPj6LSvdlGA7ggZ2MYtAISAqDVYe8yivLijqr1KDlXTz1o24fxIP9flVY6a6E_NRYkzV0KgM4fZ94qyQAtPBjPofLa',
    desc: 'Wide, shallow matte ceramic bowl designed for whisker comfort.',
    details: [
      'Low 1.5-inch curved rim eliminates whisker fatigue during meals',
      'Lead-free food-safe stoneware glaze in warm alabaster matte',
      'Weighted kiln-fired base resists sliding across tile or wood',
    ],
    variants: ['Warm Ivory', 'Soft Sage'],
    careNote: 'Dishwasher and microwave safe for effortless daily rinsing.',
  },
  {
    id: 'adventure-leash',
    name: 'TrailPaw Adventure Leash',
    price: 1499,
    category: 'Dogs',
    tags: ['Dogs'],
    rating: 4.7,
    reviewCount: 39,
    bestSeller: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrChQLWbOgvBgGGSFmzymoFS8J7gYo-LUgDpYpnd6NkHL3gJ8HV-FdS3TZ1JPcFQZVOYM7fvuHRlX3g_M5yfKxLUW8uYXnz4pk3Yyr2mtwmW75Psu5nw3mT4ZuoQiEoSeo8tLiYTjv3_NHL9f7gRyXLN7I-euHvyuTBdO_QnmyjgVKIEXv36Ez6YxPypfslVeaihuVwztAJhOKlh41mqkZRJqtbhZNqpt8xU9NOJ7SNGJSeG3plslN-sCk68JijK',
    desc: 'Handcrafted caramel leather handle with braided forest-green rope.',
    details: [
      'Full-grain vegetable-tanned leather softens beautifully with age',
      'Solid brushed brass swivel clasp and O-ring for waste bags',
      'Weather-resistant 10mm braided cotton-poly climbing cord',
    ],
    variants: ['5 ft Standard', '6 ft Trail'],
    careNote: 'Hand wash rope in mild soap; condition leather twice yearly.',
  },
  {
    id: 'cloud-cushion',
    name: 'CozyPaw Cloud Cushion',
    price: 2699,
    category: 'Beds',
    tags: ['Cats', 'Dogs', 'Beds'],
    rating: 4.8,
    reviewCount: 41,
    bestSeller: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAoRB6GBvcOjYb_Ua9M3hkk7ThUv3JstE1Yco6vy-7mQsoyTcT1tJtjoKRLaDLKY7DHdU_SDcr8oj4EPo5OEhy1UvwTRtEYf7GdzJOBIXy6wS8cL-YNXxbTPV3xzkN9FNkkm4QopX6U7fVX1A1vS3bD40aagmbsWFGLJoj4_hMvM0kgk_HCwZJeTrjPqg_ZIu0fEPJatnrlfuHysOX8__vQWoEiWs0AIHcLmoG3WdcZuEqhqdzPsv8BntsezA',
    desc: 'Round cream boucle floor cushion for sunbeam lounging.',
    details: [
      'Plush recycled-fiber fill cradles curled-up cats and small dogs',
      'Textured ivory boucle upholstery blends into warm living spaces',
      'Reinforced central tuft prevents fill from shifting over time',
    ],
    variants: ['22" Round', '28" Round'],
    careNote: 'Remove outer shell to wash cold; tumble dry on low heat.',
  },
  {
    id: 'feather-wand',
    name: 'WhiskerPlay Feather Wand',
    price: 649,
    category: 'Toys',
    tags: ['Cats', 'Toys'],
    rating: 4.9,
    reviewCount: 57,
    bestSeller: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAr7uVuOkcYpCS01nvv3tWYXxHatJWiH_ik6wl6YHmTyJ22Yc3iA8rIDutCSYoVlTV0dym61Oo4Tt-UQxsK8mqEBFUVkH0pg3KCV_OPXKdrM0DVtWCw2taIqEpzSdISle0QmN9IOjkXUdfNiaLOvj4CkKgKTglu6wRLbGfneD8tiu_dCJEBP9o_kK_IjYT9gCgXhegHBj4-8WgGqr7eYFYYXJLPAVwQofMrXGUMrKMLsU8Wri0TO-X1ME6t',
    desc: 'Natural beechwood wand with soft feathers and gentle brass bell.',
    details: [
      'Ergonomic unfinished beechwood rod with smooth rounded grip',
      'Cruelty-free undyed feathers paired with unbleached linen cord',
      'Swivel attachment keeps play energetic and tangle-free',
    ],
    variants: ['Single Wand', 'Wand + Refill Trio'],
    careNote: 'Store in a drawer between supervised play sessions.',
  },
  {
    id: 'coat-mist',
    name: 'Botanical Coat Mist',
    price: 799,
    category: 'Grooming',
    tags: ['Dogs', 'Cats', 'Grooming'],
    rating: 4.8,
    reviewCount: 33,
    bestSeller: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBdCphW-T-d0UPxJLcI4xYl4k-16Hebx51ITFdjvaiSG2JyFf-LvyxmtyA0BjCCwtDOGqQ8DqeAHL5-YdQRgcBuLkfTRyl-h_rqECa1l-KFhJTP1QPX_iDx1DDeznmPtqqMpSB1MV98MCRRQbtradjKXseiJY0is7YiXxWsFoXJmVLuj7dToI_AqWuVmcXjZkqIkaJ2ci3g6xefHaK3Iq4Cibei9Kh6CmyN3Sjgvp6j3LWwN2b5yVDG',
    desc: 'Chamomile and oat conditioning spray for a soft, fresh coat.',
    details: [
      'pH-balanced botanical blend crafted for sensitive skin and coats',
      'Colloidal oat, aloe vera, and organic chamomile detangle gently',
      'Amber glass bottle preserves soothing botanical extracts',
    ],
    variants: ['120ml Travel', '240ml Studio'],
    careNote: 'Lightly mist over dry coat avoiding eyes, then brush through.',
  },
  {
    id: 'salmon-bites',
    name: 'Wild Salmon Bites',
    price: 699,
    category: 'Food & Treats',
    tags: ['Cats', 'Dogs', 'Food & Treats'],
    rating: 4.9,
    reviewCount: 71,
    bestSeller: false,
    img: SALMON_BITES_IMAGE,
    desc: 'Single-ingredient freeze-dried wild Alaskan salmon morsels.',
    details: [
      'Sustainably caught salmon rich in Omega-3 fatty acids',
      'Slowly freeze-dried to lock in aroma and natural nutrition',
      'Ideal as a high-value training treat or crumbled meal topper',
    ],
    variants: ['85g Tin', '170g Refill'],
    careNote: 'Reseal tightly after opening; no refrigeration required.',
  },
  {
    id: 'heritage-collar',
    name: 'Willow Heritage Leather Collar',
    price: 1399,
    category: 'Dogs',
    tags: ['Dogs'],
    rating: 4.9,
    reviewCount: 44,
    bestSeller: false,
    img: LEATHER_COLLAR_IMAGE,
    desc: 'Full-grain caramel leather collar with brushed brass buckle and stitching.',
    details: [
      'Vegetable-tanned saddle leather with smooth rolled inner edge',
      'Hand-waxed linen stitching resists fraying on daily walks',
      'Solid brass hardware paired with matching engraved ID ring',
    ],
    variants: ['Small (10–14")', 'Medium (14–18")', 'Large (18–22")'],
    careNote: 'Wipe with a damp cloth; apply natural leather balm seasonally.',
  },
  {
    id: 'sisal-post',
    name: 'Nordic Oak Sisal Scratcher',
    price: 2999,
    category: 'Cats',
    tags: ['Cats', 'Toys'],
    rating: 4.8,
    reviewCount: 29,
    bestSeller: false,
    img: SISAL_SCRATCHER_IMAGE,
    desc: 'Sculptural woven sisal scratching post on a solid warm oak base.',
    details: [
      'Tightly wrapped natural sisal fiber satisfies healthy claw care',
      'Weighted 16-inch oak disc stays rock-steady during vigorous stretches',
      'Removable cream merino wool pom-pom inspires solo play',
    ],
    variants: ['Standard (26" Tall)', 'Tall (34" Tall)'],
    careNote: 'Brush loose fibers occasionally; tighten base bolt yearly.',
  },
  {
    id: 'rope-duo',
    name: 'Meadow Braided Rope Duo',
    price: 599,
    category: 'Toys',
    tags: ['Dogs', 'Toys'],
    rating: 4.7,
    reviewCount: 36,
    bestSeller: false,
    img: ROPE_TOY_IMAGE,
    desc: 'Set of two organic cotton braided chew ropes in forest and oatmeal hues.',
    details: [
      'Dyed with gentle plant-based pigments safe for daily chewing',
      'Tightly knotted ends help massage gums and reduce light plaque',
      'Ideal for tug games, gentle fetch, and teething puppies',
    ],
    variants: ['Small / Puppy Duo', 'Medium / Large Duo'],
    careNote: 'Machine wash inside a laundry bag on warm; air dry fully.',
  },
  {
    id: 'oat-shampoo',
    name: 'Oat & Chamomile Studio Wash',
    price: 899,
    category: 'Grooming',
    tags: ['Dogs', 'Cats', 'Grooming'],
    rating: 4.9,
    reviewCount: 53,
    bestSeller: false,
    img: OAT_SHAMPOO_IMAGE,
    desc: 'Small-batch soothing bath cleanser in a refillable amber glass pump bottle.',
    details: [
      'Sulfate-free coconut cleanser paired with colloidal oatmeal',
      'Formulated in collaboration with our Grooming Studio and vet team',
      'Refillable at our Kasba boutique for ₹150 off every return bottle',
    ],
    variants: ['350ml Amber Bottle', 'Brush + Wash Set'],
    careNote: 'Lather gently into wet coat, avoid eyes, and rinse thoroughly.',
  },
];

export const VET_SERVICES: VetServiceItem[] = [
  {
    id: 'vet-wellness',
    title: 'Comprehensive Wellness Exam',
    duration: '30 min',
    priceLabel: '₹600 visit',
    description:
      'Gentle nose-to-tail physical checkup covering heart, lungs, coat health, weight tracking, and preventive guidance.',
  },
  {
    id: 'vet-vaccine',
    title: 'Core & Lifestyle Vaccinations',
    duration: '20 min',
    priceLabel: 'From ₹500',
    description:
      'Tailored puppy, kitten, and adult booster plans administered calmly with complete digital vaccination records.',
  },
  {
    id: 'vet-dental',
    title: 'Dental & Oral Health Check',
    duration: '25 min',
    priceLabel: '₹450 visit',
    description:
      'Gum assessment, plaque scoring, and practical home brushing routines tailored to dogs and cats.',
  },
  {
    id: 'vet-nutrition',
    title: 'Nutrition & Allergy Consultation',
    duration: '30 min',
    priceLabel: '₹550 visit',
    description:
      'Personalized diet plans for sensitive stomachs, itchy coats, picky eaters, and healthy senior weight.',
  },
  {
    id: 'vet-senior',
    title: 'Senior Pet Comfort Care',
    duration: '40 min',
    priceLabel: '₹750 visit',
    description:
      'Thoughtful mobility evaluations, arthritis comfort support, and wellness screening for aging companions.',
  },
  {
    id: 'vet-urgent',
    title: 'Minor Illness & Urgent Triage',
    duration: 'Same-day slots',
    priceLabel: '₹700 visit',
    description:
      'Prompt evaluation for ear discomfort, minor scrapes, paw irritations, or sudden digestive changes.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA4EZL-VNIhMs5bwzVnHcHkJJVCXwa3j4QUeKYFyHLE0nwJaWx8A8IlBX4UNp340Ss29rNasp-nTgY-pcTkdiM4pOqtBa4RH1f761E4gSyytI6MafwiRZTrZ_GSma1X6vm8WVSs2h-kkCoMf6q4bdvrt8guza_zViucxAcYtXra_iDCM1qVL2BIFec1WxrczcaWZxXLdiULFX-gbXhG92qJFsvCjI8yHqwmEPn426fdEvJMrT-BnbnPpWjPv3o',
    alt: 'Golden retriever puppy napping on a plush cream pet bed',
    caption: 'Afternoon naps on the PoshPaw Plush Bed',
  },
  {
    id: 'gal-2',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDOxwXyAYv7sz54V3Kje02wxA403I5LGW1WX6_DX-sfR93owi_x_AC_Q1I4s174T61uxSUvOqSAcnQSE2MPoCTIrgVUJPrqH2ul9WcF4_w3haPOQ1rGV-6IG43qENQLYXzpFx4OW_DUjRzsxI-U81Q1IOfBCdkvFu4Lls8slVi23sIxcPAWqJM7STSs2FV_59342neCQExAZTO_qHekO_wISnsJD9Jotp20j7QM5okK_hJguxQnhC5x2V0Z-w',
    alt: 'Fluffy ginger cat playing with a feather wand',
    caption: 'Playtime with the WhiskerPlay Feather Wand',
  },
  {
    id: 'gal-3',
    img: TREAT_BAR_IMAGE,
    alt: 'Boutique treat bar with glass jars',
    caption: 'Freshly baked biscuits at our Kasba Treat Bar',
  },
  {
    id: 'gal-4',
    img: VET_CLINIC_IMAGE,
    alt: 'Calm veterinary checkup room inside PAW & POSH',
    caption: 'Gentle wellness checkups in our Vet Suite',
  },
  {
    id: 'gal-5',
    img: GROOMING_STUDIO_IMAGE,
    alt: 'Serene pet grooming studio',
    caption: 'Calm coat care in The Grooming Studio',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      '“Mishti refuses to sleep anywhere else since we brought home the PoshPaw Plush Bed. The linen cover washes beautifully and blends right into our living room.”',
    author: 'Sohini Chatterjee',
    pet: 'Pet parent to Mishti (Golden Retriever)',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote:
      '“Mochi is notoriously picky, yet she comes running the second she hears the Wild Salmon Bites tin open. Dr. Sen and Sourav helped us pick the gentlest nutrition plan.”',
    author: 'Arjun Mukherjee',
    pet: 'Pet parent to Mochi (Ragdoll Cat)',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote:
      '“Our favourite Saturday stop in Kasba! Phuchka gets a brush-out in the grooming studio, sees the vet for his checkup, and picks a biscuit from the treat bar.”',
    author: 'Riya Banerjee',
    pet: 'Pet parent to Phuchka (Cockapoo)',
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-shipping',
    question: 'How does shipping and local Kolkata delivery work?',
    answer:
      'Orders placed before 2:00 PM Tue–Sat dispatch the same day. Local doorstep delivery around Kasba and South Kolkata is complimentary on orders of ₹1,500 or more, or a flat ₹99 under ₹1,500.',
  },
  {
    id: 'faq-vet',
    question: 'How do I book an appointment with your in-house veterinarian?',
    answer:
      'You can request wellness exams, vaccinations, dental checks, or minor illness visits right from our Veterinary Services booking form via WhatsApp. Appointments are confirmed only once our clinic team replies with availability.',
  },
  {
    id: 'faq-grooming',
    question: 'Do I need an appointment for The Grooming Studio?',
    answer:
      'Full baths and coat trims are scheduled in advance to keep the studio calm and one-on-one. Quick nail buffs and brush-outs are welcome Tue–Fri as walk-ins when availability allows.',
  },
  {
    id: 'faq-returns',
    question: 'What is your return and exchange policy?',
    answer:
      'Unused collars, leashes, bowls, toys, and unwashed bedding may be returned or exchanged within 30 days with your receipt. Unopened treat pouches can also be returned within 14 days.',
  },
  {
    id: 'faq-ingredients',
    question: 'Are your treats safe for sensitive stomachs?',
    answer:
      'Every biscuit at our Kasba Treat Bar is baked in small batches without wheat, corn, soy, or artificial preservatives. Full single-ingredient options like Wild Salmon Bites are ideal for sensitive pets.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Sweta Ghosh',
    role: 'Founder & Lead Curator',
    bio: 'Started PAW & POSH after a decade sourcing sustainable home textiles, bringing heirloom comfort to pet essentials.',
  },
  {
    name: 'Dr. Ananya Sen, DVM',
    role: 'Lead Veterinarian',
    bio: 'Compassionate companion-animal veterinarian focused on fear-free wellness exams, preventive medicine, and gentle senior care.',
  },
  {
    name: 'Sourav Dasgupta',
    role: 'Pet Nutrition Advisor',
    bio: 'Specializes in gentle, whole-ingredient diets and small-batch treats tailored for picky eaters and sensitive coats.',
  },
  {
    name: 'Debjani Roy',
    role: 'Head Groomer',
    bio: 'Certified calm-handling groomer leading our sunlit studio with botanical washes and stress-free brush-outs.',
  },
];
