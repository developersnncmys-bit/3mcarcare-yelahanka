import "./Stats.css";

const stats = [
  { value: "100,000+", label: "Vehicles Serviced" },
  { value: "75+", label: "Studios Across India" },
  { value: "10M+", label: "Satisfied Customers" },
  { value: "100+", label: "Years of 3M Innovation" },
];

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-inner">
        <ul className="stats-grid">
          {stats.map(({ value, label }) => (
            <li key={label} className="stats-item">
              <span className="stats-value">{value}</span>
              <span className="stats-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
