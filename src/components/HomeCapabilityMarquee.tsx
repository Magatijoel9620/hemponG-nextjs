const capabilities = [
  "Websites",
  "Business Systems",
  "Mobile Apps",
  "Automation",
  "AI Experiences",
  "Digital Products",
];

function CapabilityItems() {
  return (
    <div className="home-capability-marquee__group">
      {capabilities.map((capability) => (
        <span className="home-capability-marquee__item" key={capability}>
          <span>{capability}</span>
          <span
            aria-hidden="true"
            className="home-capability-marquee__separator"
          />
        </span>
      ))}
    </div>
  );
}

export default function HomeCapabilityMarquee() {
  return (
    <div
      aria-label="Hempon Group capabilities"
      className="section-shell home-capability-marquee"
      role="group"
    >
      <div className="home-capability-marquee__viewport">
        <div className="home-capability-marquee__track">
          <CapabilityItems />
          <div aria-hidden="true">
            <CapabilityItems />
          </div>
        </div>
      </div>
    </div>
  );
}
