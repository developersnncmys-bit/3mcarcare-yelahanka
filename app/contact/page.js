import Faq from "../components/Faq";
import ContactHero from "./ContactHero";
import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";
import StudiosVisit from "./StudiosVisit";
import ContactFinalCta from "./ContactFinalCta";

export const metadata = {
  title: "Contact 3M Car Care Studio HSR Layout",

  description:
    "Contact 3M Car Care Studio HSR Layout for professional car care. Call, WhatsApp or book your car care service today.",
  alternates: {
    canonical: "https://3mcarcarestudiohsr.com/contact",
  },
};

const contactFaqs = [
  {
    q: "Do I need an appointment before visiting 3M Car Care Studio HSR Layout?",
    a: "An appointment is recommended. Call or WhatsApp us at +91 8951100010 to book your slot.",
  },
  {
    q: "Can I get a quote before booking a car care service?",
    a: "Yes. Contact 3M Car Care Studio Bangalore with your car details and requirements to discuss suitable service options.",
  },
  {
    q: "Which 3M car care service is right for my car?",
    a: "Our team can recommend the right solution based on your car, usage and requirements, including 3M Paint Protection Film, 3M Graphene Coating, 3M Ceramic Coating and detailing services.",
  },
  {
    q: "Can I visit the studio before choosing a service?",
    a: "Yes. Visit our 3M Car Care Studio HSR Layout in 7th Sector, Bengaluru, to discuss your car care requirements with our team.",
  },
  {
    q: "How can I book a car care service in HSR Layout?",
    a: "Call or WhatsApp +91 8951100010 or submit the enquiry form on this page to book your preferred service.",
  },
  {
    q: "What services can I enquire about at 3M Car Care Studio?",
    a: "You can enquire about 3M Paint Protection Film, 3M Graphene Coating, 3M Ceramic Coating, 3M Sun Control Film, 3M Rodent Repellent Treatment, 3M Car Detailing, 3M Car Interior Cleaning, 3M Anti-Corrosion Treatment, 3M Car Wraps and 3M Car Mats."
  }
];

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactChannels />
      <ContactForm />
      <StudiosVisit />
      <Faq
        eyebrow="COMMON QUESTIONS"
        title="Frequently Asked Questions"
        items={contactFaqs}
      />
      <ContactFinalCta />
    </>
  );
}
