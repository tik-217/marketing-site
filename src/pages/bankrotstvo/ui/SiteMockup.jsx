export function SiteMockup({ scenario, published = false }) {
  return (
    <div className="bfl-preview__site">
      <div className="bfl-preview__bar">yurist.example</div>
      <div className="bfl-preview__hero">
        <h4>{scenario.title}</h4>
        <p>{scenario.lead}</p>
        <span>{scenario.action}</span>
      </div>
      {published && <div className="bfl-next">{scenario.sections[0][0]}</div>}
    </div>
  )
}
