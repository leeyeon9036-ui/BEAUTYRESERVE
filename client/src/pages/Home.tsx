import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import BookingForm from "@/components/BookingForm";

export default function Home() {
  const bookingFormRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    bookingFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <HeroSection onBookingClick={scrollToBooking} />
      <div ref={bookingFormRef}>
        <BookingForm />
      </div>
    </div>
  );
}
