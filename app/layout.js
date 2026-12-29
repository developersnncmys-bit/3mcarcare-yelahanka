import Script from "next/script";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import BookingModalProvider from "./components/BookingModalProvider";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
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
