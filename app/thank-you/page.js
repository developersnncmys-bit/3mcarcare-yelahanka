import ThankYou from "./ThankYou";

export const metadata = {
  title: "Thank You | 3M Car Care Studio Bangalore",
  description:
    "Thank you for your enquiry. Our team at 3M Car Care Studio Bangalore will get in touch with you shortly.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/thank-you",
  },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
