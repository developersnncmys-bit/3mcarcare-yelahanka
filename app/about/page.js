import Faq from "../components/Faq";
import AboutHero from "./AboutHero";
import WhoWeAre from "./WhoWeAre";
import MissionVision from "./MissionVision";
import Philosophy from "./Philosophy";
import Standards from "./Standards";
import People from "./People";
import StudioExperience from "./StudioExperience";
import OurPromise from "./OurPromise";
import AboutCta from "./AboutCta";

export const metadata = {
  title: "About 3M Car Care Studio Bangalore | Sarjapura & HSR Layout",
  description:
    "Know more about our professional car care approach, quality standards and premium detailing expertise at Sarjapura and HSR Layout, Bangalore.",
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/about",
  },
};

const aboutFaqs = [
  {
    q: "How do I know which car care treatment is right for my car?",
    a: "Our team assesses your vehicle, usage and requirements before recommending a suitable protection, detailing or styling solution.",
  },
  {
    q: "Should I get PPF or ceramic coating for a new car?",
    a: "It depends on your priority. 3M paint protection film focuses on physical paint protection, while 3M ceramic coating enhances gloss and surface protection.",
  },
  {
    q: "How long will my car care service take?",
    a: "Service time depends on the treatment and vehicle condition. Our team will provide an estimated completion time before the work begins.",
  },
  {
    q: "Can I visit the studio before deciding on a service?",
    a: "Yes. You can visit our Sarjapura or HSR Layout studio, discuss your requirements and understand the available options before booking.",
  },
  {
    q: "Can you recommend a treatment based on my budget?",
    a: "Yes. Tell us your car, concerns and budget, and our team can help you choose a suitable car-care solution.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
      <MissionVision />
      <Philosophy />
      <Standards />
      <People />
      <StudioExperience />
      <OurPromise />
      <AboutCta />
      <Faq
        eyebrow="COMMON QUESTIONS"
        title="Frequently Asked Questions"
        items={aboutFaqs}
      />
    </>
  );
}
