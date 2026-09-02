import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import BookingModalProvider from "./components/BookingModalProvider";

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "3M Car Care Studio Sarjapura & HSR Layout | Premium Car Care",
  description:
    "Visit 3M Car Care Studio in Sarjapura & HSR Layout for PPF, ceramic and graphene coating, detailing, sun films, car wraps and interior care.",
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${plusJakartaSans.variable}`}
    >
      <body>
        <BookingModalProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </BookingModalProvider>
      </body>
    </html>
  );
}
