import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Intro from "./components/Intro";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import WhyChoose from "./components/WhyChoose";
import Packages from "./components/Packages";
import Gallery from "./components/Gallery";
import HowItWorks from "./components/HowItWorks";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import CtaBanner from "./components/CtaBanner";
import BookingForm from "./components/BookingForm";
import Faq from "./components/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Intro />
      <Services />
      <BeforeAfter />
      <WhyChoose />
      <Packages />
      <Gallery />
      <HowItWorks />
      <Locations />
      <Testimonials />
      <BookingForm />
      <CtaBanner />
      <Faq />
    </>
  );
}
