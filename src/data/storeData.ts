import tailoringWhiteTableImg from '../assets/images/raymond_tailoring_white_table_1796736181938.jpg';

const baseUrl = import.meta.env.BASE_URL;
const camCamelSuitImg = `${baseUrl}assets/aistudio/image_c0f2dd73.png`;
const camBurgundyReceptionImg = `${baseUrl}assets/aistudio/image_105657fc.png`;
const shopMainFloorImg = `${baseUrl}assets/aistudio/image_020f4521.png`;
const camShirtTrouserImg = `${baseUrl}assets/aistudio/image_95fd242f.png`;
const shopDisplayFloorImg = `${baseUrl}assets/aistudio/image_7f43f112.png`;

export interface CollectionCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  overview: string;
  fabricNotes: string;
  stylingGuidance: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  seasonLabel: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  spanClass: string;
  aspectClass: string;
}

export const STORE_INFO = {
  brandName: 'The Raymond Shop',
  branchTitle: 'The Raymond Shop — Khader Nawaz Khan Road, Nungambakkam',
  shortLocation: 'Khader Nawaz Khan Road, Nungambakkam',
  category: "Premium Men's Clothing & Custom Tailoring",
  addressLines: [
    'Shop No. 34, Kakani Tower',
    'Opposite Louis Philippe, Khader Nawaz Khan Rd',
    'Nungambakkam, Chennai, Tamil Nadu 600034, India',
  ],
  fullAddress:
    'Shop No. 34, Kakani Tower, Opposite Louis Philippe, Khader Nawaz Khan Rd, Nungambakkam, Chennai, Tamil Nadu 600034, India',
  phoneDisplay: '080 4493 9677',
  phoneHref: 'tel:+918044939677',
  hoursLabel: 'Monday to Sunday',
  hoursTime: '10:30 AM – 9:30 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Raymond+Shop+Kakani+Tower+Khader+Nawaz+Khan+Road+Nungambakkam+Chennai+600034',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=80.2468%2C13.0562%2C80.2568%2C13.0646&layer=mapnik&marker=13.0604%2C80.2518',
  verifiedLinks: [
    {
      label: 'Raymond Official Store',
      href: 'https://www.myraymond.com',
      handle: 'myraymond.com',
    },
    {
      label: 'Raymond Heritage',
      href: 'https://www.raymond.in',
      handle: 'raymond.in',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/theraymondshop/',
      handle: '@theraymondshop',
    },
  ],
} as const;

export const HERO_SLIDES = [
  {
    id: 'showroom-main-floor',
    image: shopMainFloorImg,
    alt: 'The Raymond Shop showroom interior with white floors, folded formal shirts on display tables, red accent wall, and full suiting cloth shelves',
    caption: 'Inside The Raymond Shop — Khader Nawaz Khan Road',
    objectPosition: 'object-center',
  },
  {
    id: 'signature-three-piece-finish',
    image: camCamelSuitImg,
    alt: 'Gentleman in a tailored camel wool three-piece suit — Raymond Finish campaign',
    caption: 'Three-Piece Formal Tailoring — The Complete Man',
    objectPosition: 'object-[center_18%]',
  },
  {
    id: 'evening-reception-red',
    image: camBurgundyReceptionImg,
    alt: 'Gentleman wearing a deep burgundy three-piece shawl-lapel reception suit — Raymond campaign',
    caption: 'Evening & Occasion Wear — Red Richness Collection',
    objectPosition: 'object-[center_16%]',
  },
];

export const ABOUT_MEDIA = {
  image: shopDisplayFloorImg,
  alt: 'The Raymond Shop showroom floor displaying Park Avenue shirting walls, Raymond gift boxes, formal jackets, and accessories',
};

export const TAILORING_MEDIA = {
  image: tailoringWhiteTableImg,
  alt: 'Master tailor measuring fine charcoal wool cloth on a white showroom table top in front of floor-to-ceiling fabric shelves',
};

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'formal-wear',
    title: 'Formal Wear',
    subtitle: 'Architectural silhouettes for daily distinction',
    image: camShirtTrouserImg,
    imageAlt: 'Gentleman in crisp pale blue formal shirt and tailored grey pleated trousers',
    objectPosition: 'object-[center_10%]',
    overview:
      'Designed for composed presence from morning boardrooms to evening receptions. Our formal wear range pairs breathable suiting cloths with clean, balanced proportions.',
    fabricNotes:
      'Fine merino wool blends, crisp high-twist weaves, and breathable linen-wool constructions suited to Chennai’s climate.',
    stylingGuidance:
      'Available across ready-to-wear silhouettes as well as custom-measured appointments with our in-store master tailors.',
  },
  {
    id: 'business-suits',
    title: 'Business Suits',
    subtitle: 'Structured shoulders and refined drape',
    image: camCamelSuitImg,
    imageAlt: 'Gentleman wearing a tailored three-piece business suit and silk tie',
    objectPosition: 'object-[center_10%]',
    overview:
      'Two-piece and three-piece business suits crafted for effortless movement and sharp recovery throughout long travel and executive schedules.',
    fabricNotes: 'Superfine worsted wools in camel, navy, charcoal, slate, and subtle weaves.',
    stylingGuidance:
      'Visit Kakani Tower for individual chest, waist, and sleeve calibration or full bespoke suit construction.',
  },
  {
    id: 'shirts-trousers',
    title: 'Shirts and Trousers',
    subtitle: 'Crisp cotton shirting and tailored leg lines',
    image: shopMainFloorImg,
    imageAlt: 'Folded formal blue dress shirts arranged on showroom display tables with suiting shelves behind',
    objectPosition: 'object-[42%_65%]',
    overview:
      'Foundational wardrobe pieces built on clean collar structure, fine cotton weave, and trousers cut for natural drape.',
    fabricNotes: 'Two-ply cotton poplins, fine twills, and wrinkle-resistant wool-rich trouser cloths.',
    stylingGuidance:
      'Matched in-store by sleeve length, collar profile, and rise preference for seamless everyday pairing.',
  },
  {
    id: 'blazers',
    title: 'Blazers',
    subtitle: 'Unstructured ease meets classic tailoring',
    image: shopDisplayFloorImg,
    imageAlt: 'Showroom display featuring tailored blazers, formal shirts, and curated menswear accessories',
    objectPosition: 'object-[42%_45%]',
    overview:
      'Versatile single-breasted and textured sports jackets tailored to bridge formal commitments and smart-casual evenings.',
    fabricNotes: 'Textured hopsack, brushed wool blends, and lightweight seasonal weaves.',
    stylingGuidance:
      'Pairs effortlessly with crisp cotton shirts and tailored chinos or pleated worsted trousers.',
  },
  {
    id: 'wedding-occasion',
    title: 'Wedding and Occasion Wear',
    subtitle: 'Reception suits, Bandhgalas, and celebratory attire',
    image: camBurgundyReceptionImg,
    imageAlt: 'Gentleman wearing a rich burgundy shawl-lapel three-piece evening reception suit',
    objectPosition: 'object-[center_10%]',
    overview:
      'Understated ceremonial attire for grooms, family hosts, and milestone celebrations—combining rich evening hues with contemporary tailoring discipline.',
    fabricNotes: 'Rich silk-wool blends, deep burgundy worsteds, and refined ceremonial finishes.',
    stylingGuidance:
      'Dedicated wedding consultations and multi-fitting custom tailoring schedules available at our Nungambakkam store.',
  },
  {
    id: 'premium-menswear',
    title: 'Premium Menswear',
    subtitle: 'Fine cloth selection and artisanal finishing',
    image: tailoringWhiteTableImg,
    imageAlt: 'Master tailor unrolling merino wool suiting on a white counter with wall shelves of cloth bolts behind',
    objectPosition: 'object-center',
    overview:
      'A curated wardrobe spanning signature suiting lengths, gift-ready shirting boxes, and refined accessories selected for lasting quality.',
    fabricNotes: 'Heritage Raymond worsted textiles alongside curated ready-to-wear essentials.',
    stylingGuidance:
      'Explore fabric books in person at our consultation counters with tactile guidance from our Khader Nawaz Khan Road stylists.',
  },
];

export const TAILORING_PILLARS = [
  {
    index: '01',
    title: 'Personalized Tailoring',
    description:
      'Every bespoke commission begins at our fabric counter—selecting cloth weight, lapel geometry, lining, and button finish tailored to your posture and occasion.',
  },
  {
    index: '02',
    title: 'Custom-Fitted Formal Clothing',
    description:
      'Over twenty precise anatomical measurements guide pattern drafting so jackets settle cleanly across the collar and shoulders without pulling.',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'From hand-finished pick stitching and balanced pattern matching to breathable internal canvassing, each garment is constructed for longevity.',
  },
  {
    index: '04',
    title: 'Individual Styling & Fit',
    description:
      'Dedicated master tailors conduct structured baste and final fittings at our Nungambakkam salon to refine sleeve pitch, break, and drape.',
  },
];

export const EDITORIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Nungambakkam Showroom',
    caption: 'White display counters, curated formalwear, and full-wall suiting lengths.',
    seasonLabel: 'Showroom Study 01',
    image: shopMainFloorImg,
    imageAlt: 'Wide interior view of The Raymond Shop showing white floors, shirt displays, and suiting wall',
    objectPosition: 'object-center',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: "It's the Finish",
    caption: 'Three-piece camel suiting tailored for structured poise.',
    seasonLabel: 'Campaign Study 02',
    image: camCamelSuitImg,
    imageAlt: 'Gentleman walking in a tailored camel three-piece suit',
    objectPosition: 'object-[center_10%]',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-3',
    title: 'Red Richness for Evening',
    caption: 'Deep burgundy shawl-lapel three-piece suit for reception evenings.',
    seasonLabel: 'Reception Study 03',
    image: camBurgundyReceptionImg,
    imageAlt: 'Gentleman wearing a rich burgundy three-piece reception suit',
    objectPosition: 'object-[center_10%]',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-4',
    title: 'Style That Speaks for Itself',
    caption: 'Crisp sky-blue shirting paired with tailored pleated trousers.',
    seasonLabel: 'Editorial Study 04',
    image: camShirtTrouserImg,
    imageAlt: 'Gentleman in crisp light blue shirt and pleated grey trousers',
    objectPosition: 'object-[center_10%]',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-5',
    title: 'Shirting, Jackets & Accessories',
    caption: 'Ready-to-wear formal collections inside Kakani Tower.',
    seasonLabel: 'Showroom Study 05',
    image: shopDisplayFloorImg,
    imageAlt: 'Inside The Raymond Shop showing shirt shelves, blazers, and gift boxes',
    objectPosition: 'object-center',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
];
