import bottle from "@/assets/bottle.jpg.asset.json";
import clearDecals from "@/assets/clear-decals-1.jpg.asset.json";
import dieCut from "@/assets/die-cut-decals-1.jpg.asset.json";
import floorDecals from "@/assets/floor-decals-1.jpg.asset.json";
import floorDecals2 from "@/assets/floor-decals-2.jpg.asset.json";
import floorDecals3 from "@/assets/floor-decals-3.jpg.asset.json";
import floor from "@/assets/floor.jpg.asset.json";
import press from "@/assets/press.jpg.asset.json";
import storefront from "@/assets/storefront.jpg.asset.json";
import transfer from "@/assets/transfer-decals-1.jpg.asset.json";
import truck from "@/assets/truck.jpg.asset.json";
import vehicleDecals from "@/assets/vehicle-decals-1.jpg.asset.json";
import vehicleDecals3 from "@/assets/vehicle-decals-3.jpg.asset.json";
import vinylDecals from "@/assets/vinyl-decals-1.jpg.asset.json";
import wallDecals from "@/assets/wall-decals-1.jpg.asset.json";
import wall from "@/assets/wall.jpg.asset.json";
import windowDecals from "@/assets/window-decals-1.jpg.asset.json";
import windowDecals2 from "@/assets/window-decals-2.jpg.asset.json";

/** Pages other than the homepage still live on the current site. */
const SITE = "https://manhattandecals.com";
export const link = (path: string) => `${SITE}${path}`;

export const img = {
  bottle: bottle.url,
  clearDecals: clearDecals.url,
  dieCut: dieCut.url,
  floorDecals: floorDecals.url,
  floorDecals2: floorDecals2.url,
  floorDecals3: floorDecals3.url,
  floor: floor.url,
  press: press.url,
  storefront: storefront.url,
  transfer: transfer.url,
  truck: truck.url,
  vehicleDecals: vehicleDecals.url,
  vehicleDecals3: vehicleDecals3.url,
  vinylDecals: vinylDecals.url,
  wallDecals: wallDecals.url,
  wall: wall.url,
  windowDecals: windowDecals.url,
  windowDecals2: windowDecals2.url,
};

export const facts = [
  { title: "Printed in-house", text: "NYC-area production facility" },
  { title: "Free digital proof", text: "On every item, before we print" },
  { title: "2–3 day production", text: "From approval and payment" },
  { title: "Installed in NYC/NJ", text: "Ships nationwide everywhere else" },
];

export const products = [
  {
    name: "Custom Vinyl Decals",
    text: "The do-everything decal. Matte, gloss, clear, removable, or high-tack vinyl, any size up to 52″ wide.",
    image: img.vinylDecals,
    href: link("/decals/vinyl-decals/"),
  },
  {
    name: "Window Decals",
    text: "Storefront glass, office partitions, and see-through perforated film.",
    image: img.windowDecals,
    href: link("/decals/window-decals/"),
  },
  {
    name: "Wall Decals",
    text: "Vinyl graphics for interior walls in matte, gloss, clear, or removable vinyl.",
    image: img.wallDecals,
    href: link("/decals/wall-decals/"),
  },
  {
    name: "Floor Decals",
    text: "Floor vinyl under a textured anti-slip laminate, made for foot traffic.",
    image: img.floorDecals,
    href: link("/decals/floor-decals/"),
  },
  {
    name: "Vehicle Decals",
    text: "Printed decals for cars, trucks, vans, and trailers. Perforated film for rear windows.",
    image: img.vehicleDecals,
    href: link("/decals/vehicle-decals/"),
  },
  {
    name: "Custom Vinyl Lettering",
    text: "Cut vinyl letters and one-color logos, pre-spaced on transfer tape. Names, hours, USDOT numbers.",
    image: img.transfer,
    href: link("/vinyl-lettering/custom-vinyl-lettering/"),
  },
  {
    name: "Die-Cut Decals",
    text: "Cut through vinyl and backing to the exact shape of your design. No background.",
    image: img.dieCut,
    href: link("/decals/die-cut-decals/"),
  },
  {
    name: "Clear Decals",
    text: "Printed on transparent film for a painted-on look on glass, bottles, and packaging.",
    image: img.clearDecals,
    href: link("/decals/clear-decals/"),
  },
];

export const orderOnline = [
  "Any size up to 52″ wide, in ¼-inch steps",
  "The price updates as you choose the material and quantity",
  "Upload your artwork, approve the proof, and it ships in days",
  "Orders from $70; free UPS Ground over $99",
];

export const getQuote = [
  "Many sizes and quantities in one request",
  "Vehicle wraps, wall wraps, and anything over 52″ wide",
  "Installation in New York City and New Jersey",
  "A written quote by email, usually within one business day",
];

export const steps = [
  {
    title: "Send your artwork",
    text: "Upload a file with your order. No print-ready file? Design help starts from $45.",
  },
  {
    title: "Approve a free proof",
    text: "A person checks your file and emails a proof. Nothing prints until you approve it.",
  },
  {
    title: "We print and cut",
    text: "Made in-house at our NYC-area facility, 2–3 business days from approval and payment.",
  },
  {
    title: "Delivered or installed",
    text: "UPS Ground nationwide in 2–4 business days, free over $99. Installation in the NYC/NJ area.",
  },
];

export const categories = [
  {
    name: "Custom Decals",
    text: "Printed and cut vinyl graphics for glass, walls, floors, vehicles, and equipment.",
    image: img.storefront,
    href: link("/decals/"),
    all: "All decals",
    items: [
      { name: "Custom Vinyl Decals", href: link("/decals/vinyl-decals/") },
      { name: "Clear Decals", href: link("/decals/clear-decals/") },
      { name: "Die-Cut Decals", href: link("/decals/die-cut-decals/") },
      { name: "Kiss-Cut Decals", href: link("/decals/kiss-cut-decals/") },
      { name: "Window Decals", href: link("/decals/window-decals/") },
      { name: "Wall Decals", href: link("/decals/wall-decals/") },
    ],
  },
  {
    name: "Vinyl Lettering",
    text: "Cut vinyl letters, numbers, and logos, pre-spaced on transfer tape.",
    image: img.transfer,
    href: link("/vinyl-lettering/"),
    all: "All vinyl lettering",
    items: [
      { name: "Custom Vinyl Lettering", href: link("/vinyl-lettering/custom-vinyl-lettering/") },
      { name: "Window Lettering", href: link("/vinyl-lettering/window-lettering/") },
      { name: "Store Hours Decals", href: link("/vinyl-lettering/store-hours-decals/") },
      { name: "Wall Lettering", href: link("/vinyl-lettering/wall-lettering/") },
      { name: "Vehicle Lettering", href: link("/vinyl-lettering/vehicle-lettering/") },
      { name: "Numbers & Letters", href: link("/vinyl-lettering/numbers-letters/") },
    ],
  },
  {
    name: "Stickers",
    text: "Small-format vinyl stickers by the hundred: product labels, hand-outs, car and bumper stickers.",
    image: img.bottle,
    href: link("/stickers/"),
    all: "All stickers",
    items: [
      { name: "Custom Stickers", href: link("/stickers/custom-stickers/") },
      { name: "Car Stickers", href: link("/stickers/car-stickers/") },
      { name: "Bumper Stickers", href: link("/stickers/bumper-stickers/") },
    ],
  },
];

export const applications = [
  {
    name: "Storefront Decals & Graphics",
    text: "Name, hours, and promotions on street-level glass and doors.",
    image: img.storefront,
    href: link("/applications/storefront-decals/"),
  },
  {
    name: "Window Graphics",
    text: "Printed panels, privacy film, and see-through coverage for commercial glass.",
    image: img.windowDecals,
    href: link("/applications/window-graphics/"),
  },
  {
    name: "Wall Graphics",
    text: "Logo walls, printed panels, and lettering for interior painted walls.",
    image: img.wallDecals,
    href: link("/applications/wall-graphics/"),
  },
  {
    name: "Floor Graphics",
    text: "Wayfinding, queue markers, and floor promotion with anti-slip laminate.",
    image: img.floorDecals2,
    href: link("/applications/floor-graphics/"),
  },
  {
    name: "Vehicle Graphics",
    text: "Door logos and lettering ordered online; wraps and fleet programs quoted per vehicle.",
    image: img.vehicleDecals3,
    href: link("/applications/vehicle-fleet-graphics/"),
  },
  {
    name: "Office & Workplace Graphics",
    text: "Room names, glass banding, wayfinding, and logo walls for workplaces.",
    image: img.windowDecals2,
    href: link("/applications/office-graphics/"),
  },
  {
    name: "Equipment & Machinery Decals",
    text: "Asset IDs, operating labels, and branding for machines, tools, and cases.",
    image: img.vinylDecals,
    href: link("/applications/equipment-decals/"),
  },
  {
    name: "Event & Exhibition Graphics",
    text: "Temporary floor, wall, and window graphics for events, pop-ups, and exhibitions.",
    image: img.floorDecals3,
    href: link("/applications/event-graphics/"),
  },
];

export const services = [
  {
    name: "Installation in NYC and NJ",
    text: "We install what we print: storefront glass, office walls, vehicles. Quoted with the graphics, from your photos and measurements.",
    href: link("/installation/"),
  },
  {
    name: "Vehicle wraps and fleet graphics",
    text: "Full and partial wraps and fleet programs, quoted per vehicle, with unit numbers from your list.",
    href: link("/applications/vehicle-fleet-graphics/"),
  },
  {
    name: "Bulk and multi-location orders",
    text: "Large runs of one design, or the same graphics for many sites, kitted per location.",
    href: link("/business/"),
  },
  {
    name: "Wall wraps and oversized work",
    text: "Anything wider than 52″ or covering a whole wall is printed in panels and quoted.",
    href: link("/wall-wraps/"),
  },
  {
    name: "Design help",
    text: "No print-ready file? We clean up, redraw, and lay out what you have, from $45.",
    href: link("/design-services/"),
  },
  {
    name: "A proof on every order",
    text: "A person checks your file and emails a proof. Nothing is printed or cut until you approve it.",
    href: link("/resources/proofing-process/"),
  },
];

export const customers = [
  {
    name: "Retail and restaurants",
    text: "Store hours, window promotions, and floor markers.",
    image: img.storefront,
    href: link("/applications/retail-graphics/"),
  },
  {
    name: "Offices and workplaces",
    text: "Reception logos, room names, and glass graphics.",
    image: img.wall,
    href: link("/applications/office-graphics/"),
  },
  {
    name: "Contractors and fleets",
    text: "Door lettering, USDOT numbers, and unit IDs.",
    image: img.truck,
    href: link("/vinyl-lettering/vehicle-lettering/"),
  },
  {
    name: "Makers and product brands",
    text: "Labels and seals for jars, bottles, and boxes.",
    image: img.bottle,
    href: link("/applications/product-packaging-stickers/"),
  },
  {
    name: "Events and pop-ups",
    text: "Temporary graphics that come down clean.",
    image: img.floor,
    href: link("/applications/event-graphics/"),
  },
  {
    name: "Facilities and equipment",
    text: "Asset tags, operating labels, and safety marking.",
    image: img.press,
    href: link("/applications/equipment-decals/"),
  },
];

export const stats = [
  { value: "14", label: "products priced online" },
  { value: "52″", label: "maximum width per piece" },
  { value: "2–3", label: "business days to produce" },
  { value: "$99", label: "free shipping from" },
];

export const nyc = ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"];
export const nj = ["Jersey City", "Hoboken", "Newark", "Elizabeth"];

export const reasons = [
  {
    title: "We make it ourselves",
    text: "Printing, laminating, and cutting happen in our NYC-area facility, so the people answering your email can see your job.",
  },
  {
    title: "You see it before it is made",
    text: "Every item gets a digital proof at actual size. Layout, spacing, and cut line are settled before any vinyl is used.",
  },
  {
    title: "The price is on the page",
    text: "Enter your exact size and quantity and the total updates as you go. Larger jobs get a written quote.",
  },
  {
    title: "The right vinyl for the surface",
    text: "Matte as standard, with clear, removable, high-tack, floor, and window films where the job calls for them.",
  },
  {
    title: "Local when you need it",
    text: "In New York City and New Jersey we install. Everywhere else, orders ship ready to apply with instructions.",
  },
  {
    title: "One team, start to finish",
    text: "File check, proof, production, and shipping are handled by the same crew. Support is by email, and it is answered.",
  },
];

export const faqs = [
  {
    q: "What does Manhattan Decals make?",
    a: "Custom decals and vinyl lettering: printed and cut vinyl graphics for windows, walls, floors, vehicles, and equipment. We also print stickers for products and packaging, and quote vehicle wraps, wall wraps, and installed work.",
  },
  {
    q: "How do I order?",
    a: "Pick a product, set your exact size, material, and quantity, and upload your artwork. The price shows as you configure. We email a proof, and production starts once you approve it.",
  },
  {
    q: "How fast will I get my order?",
    a: "Production takes 2–3 business days after artwork approval. Shipping is 2–4 business days via UPS Ground, free on orders over $99.",
  },
  {
    q: "Do you install?",
    a: "Yes, in New York City and New Jersey, and nearby parts of the tri-state area on request. Installation is quoted with the job. Everywhere else, orders ship ready to apply.",
  },
  {
    q: "What file do I need to send?",
    a: "A vector file (AI, EPS, or PDF) is best. PNG and JPG are accepted. If your file is not print-ready, design help starts from $45.",
  },
  {
    q: "Is there a minimum order?",
    a: "Yes, orders start at $70. The minimum is for the whole order, not each item, so several small decals in one order share it.",
  },
  {
    q: "What if my job is too big for the order form?",
    a: "Anything wider than 52″, large quantities, several locations, wraps, or installed work is quoted. Send the details through the quote form and we reply by email, usually within one business day.",
  },
  {
    q: "Which material should I choose?",
    a: "Matte vinyl is the standard and suits most jobs. Choose clear for glass, removable for temporary graphics, and high-tack for textured surfaces. The material guide covers each one.",
  },
];

export const resources = [
  {
    tag: "Guide",
    name: "Decal Material Guide",
    text: "Seven decal materials compared: what each is for, where it fails, and which products offer it.",
    href: link("/resources/material-guide/"),
  },
  {
    tag: "Guide",
    name: "Decals vs Stickers",
    text: "What separates a decal from a sticker, the third option of cut lettering, and which one to order.",
    href: link("/resources/decals-vs-stickers/"),
  },
  {
    tag: "Guide",
    name: "Decal Sizing Guide",
    text: "Measure a surface, size text for its viewing distance, check your file, and see common sizes by job.",
    href: link("/resources/decal-sizing-guide/"),
  },
];

export const featuredPost = {
  tag: "Blog",
  name: "Vinyl vs. Die-Cut vs. Kiss-Cut Decals: How to Pick the Right One",
  text: "The real differences between full-sheet vinyl decals, die-cut singles, and kiss-cut decals — and which to order for logos, labels, packs, and hand-outs.",
  href: link("/blog/vinyl-vs-die-cut-vs-kiss-cut-decals/"),
  image: img.dieCut,
};
