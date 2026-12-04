import Script from "next/script";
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
  title: "Premium 3M Car Care Studio in Yelahanka",
  description:
    "Premium 3M Car Care Studio in Yelahanka offering PPF, coatings, detailing, sun films, wraps, interior care and more. Book your slot today.",
  alternates: {
    canonical: "https://3mcarcarestudiohsr.com/",
  },
  verification: {
    google: "q_LvkAW86kdbrAz06HcGYe2GuNAmP6T7r1N7FJfBwLw",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${plusJakartaSans.variable}`}
    >
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MSQSN3CH7T"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MSQSN3CH7T');
            gtag('config', 'AW-18437430095');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T594J3XF"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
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
