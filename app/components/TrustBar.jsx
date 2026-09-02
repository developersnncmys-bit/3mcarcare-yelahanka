import {
  FaAward,
  FaUserGraduate,
  FaSearchPlus,
  FaGem,
  FaClock,
  FaCarSide,
} from "react-icons/fa";
import "./TrustBar.css";

const items = [
  { Icon: FaAward, label: "Premium 3M Solutions" },
  { Icon: FaUserGraduate, label: "Trained Professionals" },
  { Icon: FaSearchPlus, label: "Attention to Detail" },
  { Icon: FaGem, label: "Quality Car Care" },
  { Icon: FaClock, label: "On-Time Delivery" },
  { Icon: FaCarSide, label: "Complete Car Care" },
];

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Why choose us">
      <div className="trust-bar-inner">
        <ul className="trust-list">
          {items.map(({ Icon, label }) => (
            <li key={label} className="trust-item">
              <span className="trust-icon" aria-hidden>
                <Icon />
              </span>
              <span className="trust-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
