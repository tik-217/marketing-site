export function Highlight({ text }) {
  const match = /сколько стоит|расчет стоимости|с ипотекой|ипотечной квартирой/i.exec(text)
  if (!match) return text
  return <>{text.slice(0, match.index)}<mark>{match[0]}</mark>{text.slice(match.index + match[0].length)}</>
}

export function SiteMockup({ scenario, published = false, highlight = false }) {
  return (
    <div className="bfl-preview__site">
      <div className="bfl-preview__bar">yurist.example</div>
      <div className="bfl-preview__hero">
        <h4>{highlight ? <Highlight text={scenario.title} /> : scenario.title}</h4>
        <p>{scenario.lead}</p>
        <span>{scenario.action}</span>
      </div>
      {published && <div className="bfl-next">{scenario.sections[0][0]}</div>}
    </div>
  )
}
