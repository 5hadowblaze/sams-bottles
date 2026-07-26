/**
 * Brand microcopy deck — calm, precise, premium outdoor-tech.
 * Sections + commerce tracks should import from here; do not hardcode strings.
 */

export const brand = {
  name: "Sam's Bottles",
  product: "Sam's Summit Flask",
  tagline: "Keeps the cold. Commands the climb.",
} as const;

export const nav = {
  brand: brand.name,
  links: [
    { href: "#temperature", label: "Temperature" },
    { href: "#build", label: "Build" },
    { href: "#everyday", label: "Everyday" },
    { href: "#collection", label: "Collection" },
    { href: "#founder", label: "Maker" },
  ],
  cartAria: "Open cart",
  cartEmptyAria: "Cart, empty",
  founderAria: "About Samuel Maine",
} as const;

export const founder = {
  name: "Samuel Maine",
  role: "Founder & maker",
  eyebrow: "The maker",
  imageSrc: "/images/samuel-maine.png",
  imageAlt: "Portrait of Samuel Maine, founder of Sam's Bottles",
  bio: "Samuel Maine built Sam's Bottles the hard way — too many cold mornings with flasks that quit early. He obsesses over insulation, grip, and the quiet details that make a bottle feel inevitable in the hand.",
  note: "One flask. Two sizes. Three mineral finishes. Designed in the UK for the ridge and the commute.",
  credit: "Designed by Samuel Maine",
} as const;

export const hero = {
  eyebrow: "Summit Flask",
  headline: brand.tagline,
  subhead:
    "Triple-wall steel. Glacier-quiet insulation. Built for the ridge and the commute.",
  cta: "Shop the flask",
  ctaSecondary: "See the build",
} as const;

export const temperature = {
  eyebrow: "Temperature",
  headline: "Cold that holds. Heat that lasts.",
  body: "Engineered insulation that stays out of the way — ice for the long day, heat for the early start.",
  chips: {
    cold: { label: "Ice hold", value: "36h" },
    hot: { label: "Heat hold", value: "18h" },
    range: { label: "Range", value: "−20°C to 100°C" },
  },
} as const;

export const build = {
  eyebrow: "Build",
  headline: "Three walls. One purpose.",
  body: "Surgical stainless, sealed for the drop, finished for the hand. Nothing decorative — everything deliberate.",
  chips: {
    walls: { label: "Walls", value: "Triple" },
    material: { label: "Shell", value: "Surgical steel" },
    drop: { label: "Drop rated", value: "2 m" },
  },
} as const;

export const everyday = {
  eyebrow: "Everyday",
  headline: "Fits the climb. Fits the cupholder.",
  body: "Leak-lock lid. Balanced grip. Sized for the trail pack and the desk — without compromise either way.",
  chips: {
    leak: { label: "Seal", value: "Leak-lock" },
    sizes: { label: "Sizes", value: "500 · 750 ml" },
    fit: { label: "Fit", value: "Cupholder ready" },
  },
} as const;

export const collection = {
  eyebrow: "Collection",
  headline: "Choose your summit.",
  body: "Two sizes. Three mineral finishes. Same flask — configured for how you move.",
  sizeLabel: "Size",
  colorLabel: "Color",
  addToCart: "Add to cart",
  added: "Added",
  fromPrice: "From",
} as const;

export const footer = {
  tagline: brand.tagline,
  trust: ["Free returns, 30 days", "Ships in 2–4 days", "No account required"],
  copyright: `© ${new Date().getFullYear()} Sam's Bottles`,
  makerLabel: "Made by",
} as const;

export const cart = {
  title: "Your pack",
  emptyTitle: "Nothing packed yet",
  emptyBody: "The Summit Flask is waiting in the collection.",
  emptyCta: "Browse collection",
  subtotal: "Subtotal",
  checkout: "Checkout",
  remove: "Remove",
  quantity: "Quantity",
} as const;

export const checkout = {
  title: "Checkout",
  subtitle: "Confirm details — payment is simulated.",
  contact: "Contact",
  shipping: "Shipping",
  name: "Full name",
  email: "Email",
  address: "Address",
  city: "City",
  postcode: "Postcode",
  country: "Country",
  pay: "Pay",
  paying: "Processing…",
  back: "Back to cart",
} as const;

export const orderSuccess = {
  title: "Order confirmed",
  body: "Your Summit Flask is on its way. This is a demo order — no payment was taken.",
  orderLabel: "Order ID",
  continue: "Continue exploring",
} as const;

/** Flat export for convenience */
export const copy = {
  brand,
  nav,
  founder,
  hero,
  temperature,
  build,
  everyday,
  collection,
  footer,
  cart,
  checkout,
  orderSuccess,
} as const;

export default copy;
