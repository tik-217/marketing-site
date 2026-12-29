export function StageHeading({ stage, title, children }) {
  return (
    <header className="bfl-method-intro">
      <span className="bfl-stage">{stage}</span>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </header>
  )
}
