/** The app's own `ease.out` curve (Warranty-app/src/design/tokens.ts). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const ICON_SRC = "/apps/keepslip/icon.png";

/**
 * Photographs behind the hero (window light on a wall) and the closing slip
 * (a receipt curling across linen). Set either to null for a plain background.
 */
export const HERO_BG: string | null = "/apps/keepslip/hero-bg.webp";
export const CTA_BG: string | null = "/apps/keepslip/cta-bg.webp";

export type Category = "audio" | "laptop" | "home" | "appliance" | "reader";

/**
 * Product photos, cropped square for thumbnails. From Unsplash (free to use
 * under the Unsplash License); photo ids noted for credit.
 */
export const PRODUCT_PHOTOS: Record<string, string> = {
  "Sony WH-1000XM5": "/apps/keepslip/products/sony-wh-1000xm5.webp", // unsplash oplCWB9A0bI
  "Dyson V12 Detect Slim": "/apps/keepslip/products/dyson-v12.webp", // unsplash DOTDOT27x_4
  "LG 8 kg Front Load": "/apps/keepslip/products/lg-washer.webp", // unsplash symELidEVhs
  "MacBook Air M3": "/apps/keepslip/products/macbook-air.webp", // unsplash iOykDIkZLQw
  "Kindle Paperwhite": "/apps/keepslip/products/kindle-paperwhite.webp", // unsplash Ia4DajEUess
  "boAt Airdopes 141": "/apps/keepslip/products/boat-airdopes.webp", // unsplash 0BDZqFLwC8Y
};

export interface SampleDeadline {
  month: string;
  product: string;
  kind: "warranty" | "return";
  price: string;
  where: string;
  bought: string;
  /** Short countdown, as the app prints it: "3 d", "2 mo". */
  left: string;
  soon: boolean;
  category: Category;
}

/**
 * One believable household, seen on 14 Dec 2026. Every date and countdown
 * here agrees with the others, and with the scanned receipt below.
 */
export const DEADLINES: SampleDeadline[] = [
  {
    month: "December 2026",
    product: "Kindle Paperwhite",
    kind: "return",
    price: "₹16,999",
    where: "Amazon",
    bought: "10 Dec 2026",
    left: "3 d",
    soon: true,
    category: "reader",
  },
  {
    month: "December 2026",
    product: "Sony WH-1000XM5",
    kind: "warranty",
    price: "₹29,990",
    where: "Croma",
    bought: "21 Dec 2025",
    left: "7 d",
    soon: true,
    category: "audio",
  },
  {
    // Ends 13 Jan 2027: exactly 30 days out, so its 30-day reminder is due.
    month: "January 2027",
    product: "Dyson V12 Detect Slim",
    kind: "warranty",
    price: "₹58,900",
    where: "Dyson",
    bought: "13 Jan 2025",
    left: "30 d",
    soon: true,
    category: "home",
  },
  {
    month: "March 2027",
    product: "MacBook Air M3",
    kind: "warranty",
    price: "₹1,14,900",
    where: "Apple BKC",
    bought: "10 Mar 2026",
    left: "2 mo",
    soon: false,
    category: "laptop",
  },
  {
    month: "March 2027",
    product: "LG 8 kg Front Load",
    kind: "warranty",
    price: "₹38,990",
    where: "Reliance Digital",
    bought: "2 Mar 2024",
    left: "2 mo",
    soon: false,
    category: "appliance",
  },
];

/** What the scanner reads off the Croma receipt, in the app's field order. */
export const SCANNED_FIELDS = [
  { label: "Product", value: "Sony WH-1000XM5" },
  { label: "Brand", value: "Sony" },
  { label: "Price", value: "₹29,990" },
  { label: "Purchase date", value: "21 Dec 2025" },
  { label: "Seller", value: "Croma" },
  { label: "Warranty", value: "12 months" },
];

/**
 * Reminders that arrive in turn on the hero phone, in the exact wording the
 * app's reminder service sends (send-warranty-notifications/describe).
 */
export const HERO_REMINDERS = [
  {
    product: "Sony WH-1000XM5",
    title: "Warranty expiring soon",
    body: "Your Sony WH-1000XM5 warranty expires in 7 days.",
  },
  {
    product: "Dyson V12 Detect Slim",
    title: "Warranty expiring soon",
    body: "Your Dyson V12 Detect Slim warranty expires in 30 days.",
  },
];

/** The captions the app cycles through while a receipt is read. */
export const SCAN_CAPTIONS = [
  "Finding the product",
  "Picking out the price",
  "Checking the dates",
  "Looking for the warranty",
];
