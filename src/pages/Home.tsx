import useScrollToHash from "../hooks/useScrollToHash";
import Hero from "../sections/Hero";
import VenueIntro from "../sections/VenueIntro";
import WhyKapoorPalace from "../sections/WhyKapoorPalace";
import Experiences from "../sections/Experiences";
import Catering from "../sections/Catering";
import WeddingJourney from "../sections/WeddingJourney";
import WeddingTypes from "../sections/WeddingTypes";
import Gallery from "../sections/Gallery";
import Instagram from "../sections/Instagram";
import Testimonials from "../sections/Testimonials";
import EnquiryForm from "../sections/EnquiryForm";
import Locations from "../sections/Locations";
import FinalCTA from "../sections/FinalCTA";

export default function Home() {
  useScrollToHash();

  return (
    <main>
      <Hero />
      <VenueIntro />
      <WhyKapoorPalace />
      <Experiences />
      <Catering />
      <WeddingJourney />
      <WeddingTypes />
      <Gallery />
      <Instagram />
      <Testimonials />
      <EnquiryForm />
      <Locations />
      <FinalCTA />
    </main>
  );
}
