const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "6281234567890";
const BASE_URL = `https://api.whatsapp.com/send/?phone=${WA_NUMBER}&text=`;

function enc(text: string) {
  return encodeURIComponent(text);
}

export function buildGeneralMessage() {
  const msg =
    "Hello Escape Horizon! I'm interested in booking your luxury villa in Seminyak, Bali. Could you please let me know availability and rates? Thank you!";
  return BASE_URL + enc(msg);
}

export function buildBookingMessage(
  checkIn?: string,
  checkOut?: string,
  guests?: number
) {
  const msg = [
    "Hello Escape Horizon! I'd like to inquire about booking your villa.",
    checkIn ? `\nCheck-in: ${checkIn}` : "",
    checkOut ? `\nCheck-out: ${checkOut}` : "",
    guests ? `\nGuests: ${guests}` : "",
    "\n\nPlease let me know availability and rates. Thank you!",
  ].join("");
  return BASE_URL + enc(msg);
}

export const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_URL ?? "https://airbnb.com/rooms/placeholder";

export const WA_PHONE_DISPLAY = "+62 812-XXXX-XXXX";
