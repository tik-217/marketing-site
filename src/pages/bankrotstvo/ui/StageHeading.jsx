export function StageHeading({ stage, title, children }) {
  return (
    <header className="bfl-method-intro">
      <span className="bfl-stage">{stage}</span>
      <h2 className="section-heading">{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}
