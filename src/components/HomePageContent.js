import Hero from "@/components/Hero";
import TrustedByBar from "@/components/TrustedByBar";
import ServicePicker from "@/components/ServicePicker";
import FeaturedWork from "@/components/FeaturedWork";
import HomeAfterWork from "@/components/HomeAfterWork";

/** Full homepage body — rendered on the server for `/` and section URLs. */
export default function HomePageContent() {
  return (
    <>
      <Hero />
      <TrustedByBar />
      <ServicePicker />
      <FeaturedWork />
      <HomeAfterWork />
    </>
  );
}
