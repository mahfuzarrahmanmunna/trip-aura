import Image from "next/image";
import TravelBookingBanner from "./components/Banner/TravelBookingBanner";
import BookingTabs from "./components/BookingTabs/BookingTabs";
import FlightBookingForm from "./components/FlightBookingForm/FlightBookingForm";
import SignatureJourneys from "./components/SignatureJourneys/SignatureJourneys";

export default function Home() {
  return (
    <>
      <TravelBookingBanner />
      {/* <BookingTabs /> */}
      <FlightBookingForm />
      <SignatureJourneys />
    </>
  );
}
