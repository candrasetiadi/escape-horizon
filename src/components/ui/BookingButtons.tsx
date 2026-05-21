import { MessageCircle } from "lucide-react";
import { buildBookingMessage, AIRBNB_URL } from "@/lib/whatsapp";
import AirbnbLogo from "@/components/ui/AirbnbLogo";

interface BookingButtonsProps {
  size?: "sm" | "lg";
  orientation?: "row" | "col";
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export default function BookingButtons({
  size = "lg",
  orientation = "row",
  checkIn,
  checkOut,
  guests,
}: BookingButtonsProps) {
  const waHref = buildBookingMessage(checkIn, checkOut, guests);
  const paddingClass =
    size === "sm" ? "px-5 py-2.5 text-sm" : "px-7 py-4 text-base";

  return (
    <div
      className={`flex gap-4 ${
        orientation === "col" ? "flex-col" : "flex-wrap"
      }`}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-wa ${paddingClass}`}
      >
        <MessageCircle size={size === "sm" ? 16 : 20} />
        Book via WhatsApp
      </a>
      <a
        href={AIRBNB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-airbnb ${paddingClass}`}
      >
        <AirbnbLogo size={size === "sm" ? 15 : 18} color="currentColor" />
        View on Airbnb
      </a>
    </div>
  );
}
