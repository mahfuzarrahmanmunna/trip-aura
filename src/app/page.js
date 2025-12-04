import Image from "next/image";
import TravelBookingBanner from "./components/Banner/TravelBookingBanner";
import BookingTabs from "./components/BookingTabs/BookingTabs";
import FlightBookingForm from "./components/FlightBookingForm/FlightBookingForm";
import SignatureJourneys from "./components/SignatureJourneys/SignatureJourneys";
import WhyChooseUsSection from "./components/WhyChooseUsSection/WhyChooseUsSection";

export default function Home() {
  return (
    <>
      <TravelBookingBanner />
      {/* <BookingTabs /> */}
      <FlightBookingForm />
      <WhyChooseUsSection />
      <SignatureJourneys />
    </>
  );
}
