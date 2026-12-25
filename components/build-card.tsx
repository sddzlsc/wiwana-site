const log = [
  ["WK 1", "Scope, sitemap, wireframe. No guessing."],
  ["WK 2", "Design system + real content in the build."],
  ["WK 3", "Pages or core user journeys working."],
  ["WK 4", "Integrations, QA, launch and handover."],
];

export function BuildCard() {
  return (
    <div className="field-wrap" aria-label="Illustrative website or app build log">
      <div className="field-card">
        <div className="field-card-top">
          <span>Launch log</span>
          <span>Site / app · 4–6 wks</span>
        </div>
        <div className="field-status">
          <span className="pulse" aria-hidden="true" />
          <span>In build</span>
        </div>
        <div className="field-log">
          {log.map(([time, text], index) => (
            <div className="field-line" key={time}>
              <span className="field-day">{time}</span>
              <span className="field-text">{text}</span>
              <span className="field-mark" aria-hidden="true">
                {index === 3 ? "●" : "✓"}
              </span>
            </div>
          ))}
        </div>
        <div className="field-card-bottom">
          <div>
            <strong>1</strong>
            <span>focused job</span>
          </div>
          <div>
            <strong>0</strong>
            <span>lock-in</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>yours</span>
          </div>
        </div>
      </div>
      <div className="field-sticker">
        <span className="field-sticker-small">Fixed quote</span>
        <span className="field-sticker-big">in 48 hours</span>
        <span className="field-sticker-small">Fixed scope · from $1.9k</span>
      </div>
      <div className="field-note">An illustrative build rhythm. Real projects vary.</div>
    </div>
  );
}
