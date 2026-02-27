export default function SectionCard({ title, subtitle, items }) {
  return (
    <section className="card section-card">
      <header>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </header>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
