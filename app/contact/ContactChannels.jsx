import { FiPhone, FiMail, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./ContactChannels.css";

const channels = [
  {
    Icon: FiPhone,
    label: "Call Us",
    value: "+91 99453 59966",
    href: "tel:+919945359966",
  },
  {
    Icon: FaWhatsapp,
    label: "WhatsApp Us",
    value: "+91 99453 59966",
    href: "https://wa.me/919945359966",
    accent: "whatsapp",
  },
  {
    Icon: FiMail,
    label: "Email Us",
    value: "3mcarcarejudiciallayout@gmail.com",
    href: "mailto:3mcarcarejudiciallayout@gmail.com",
  },
  {
    Icon: FiClock,
    label: "Business Hours",
    value: "Mon – Sun · 10:00 AM – 8:00 PM",
    href: null,
  },
];

export default function ContactChannels() {
  return (
    <section className="channels">
      <div className="channels-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> LET&rsquo;S TALK ABOUT YOUR CAR{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">
            Need Help Choosing the Right Car Care?
          </h2>
          <p className="channels-lede">
            Not sure what your car needs? Our team at 3M Car Care Studio
            Bangalore can help you understand the right solution based on your
            vehicle, its condition and your requirements. Whether you&rsquo;re
            considering paint protection, coatings, detailing, interior care or
            styling — speak with our team before you decide.
          </p>
        </header>

        <ul className="channels-grid">
          {channels.map(({ Icon, label, value, href, accent }) => {
            const content = (
              <>
                <span
                  className={`channel-icon ${
                    accent === "whatsapp" ? "channel-icon-wa" : ""
                  }`}
                  aria-hidden
                >
                  <Icon />
                </span>
                <span className="channel-label">{label}</span>
                <span className="channel-value">{value}</span>
              </>
            );

            return (
              <li key={label} className="channel-card">
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="channel-link"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="channel-link channel-link-static">
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
