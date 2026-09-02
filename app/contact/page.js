import Faq from "../components/Faq";
import ContactHero from "./ContactHero";
import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";
import StudiosVisit from "./StudiosVisit";
import ContactFinalCta from "./ContactFinalCta";

export const metadata = {
  title: "Contact 3M Car Care Studio Bangalore | Sarjapur & HSR",
  description:
    "Contact 3M Car Care Studio Bangalore for professional car care at Sarjapur & HSR Layout. Call, WhatsApp or book your car care service today.",
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/contact",
  },
};

const contactFaqs = [
  {
    q: "Do I need an appointment before visiting?",
    a: "Booking in advance is recommended so our team can understand your requirements and plan the required service time.",
  },
  {
    q: "Can I get a quote before booking?",
    a: "Yes. Share your car model and required service with our team to discuss suitable options and pricing.",
  },
  {
    q: "How do I know which treatment my car needs?",
    a: "Tell us your vehicle condition, usage and concerns, and our team can help you identify a suitable car care solution.",
  },
  {
    q: "Can I visit the studio before choosing a service?",
    a: "Yes. You can visit 3M Car Care Studio Sarjapur or 3M Car Care Studio HSR Layout to discuss your requirements before booking.",
  },
  {
    q: "How can I book a car care service?",
    a: "Call, WhatsApp or submit the enquiry form to request an appointment at 3M Car Care Studio Bangalore.",
  },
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
