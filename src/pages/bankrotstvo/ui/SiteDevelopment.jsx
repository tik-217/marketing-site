import { useState } from 'react'
import { developmentSteps as steps } from '../model/developmentSteps'
import { DevelopmentExample } from './DevelopmentExamples'

export function SiteDevelopment({ scenario }) {
  const [selected, setSelected] = useState(steps[0].id)
  const { id, title, description } = steps.find((step) => step.id === selected) ?? steps[0]

  return (
    <>
      <div className="bfl-work">
        <div className="bfl-work__menu" role="group" aria-label="Этапы разработки сайта">
          {steps.map(({ id: stepId, label }, index) => (
            <button type="button" key={stepId} aria-pressed={id === stepId} onClick={() => setSelected(stepId)}>
              <span>{String(index + 1).padStart(2, '0')}</span>{label}
            </button>
          ))}
        </div>
        <select aria-label="Этап разработки сайта" value={id} onChange={(event) => setSelected(event.target.value)}>
          {steps.map(({ id: stepId, label }, index) => <option key={stepId} value={stepId}>{index + 1} из {steps.length} · {label}</option>)}
        </select>
        <div className="bfl-work__sample" aria-live="polite">
          <h3>{title}</h3>
          {description && <p>{description}</p>}
          <DevelopmentExample id={id} key={scenario.id} scenario={scenario} />
        </div>
      </div>
      <div className="bfl-site__result">
        <h3>Что вы получите</h3>
        <p>Собственный сайт. Плюс связка с CRM.</p>
        <p>Сайт и домен остаются у вас. Передаю доступы к сайту и Метрике, материалы анализа, прототип и дизайн-макет.</p>
      </div>
    </>
  )
}
