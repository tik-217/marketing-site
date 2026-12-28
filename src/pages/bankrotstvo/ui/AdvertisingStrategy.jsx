import { scenarios, scenarioSteps } from '../model/scenarios'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'

function ScenarioSwitch({ selectedId, onChange }) {
  return (
    <div className="bfl-method__switch" role="group" aria-label="Выберите пример">
      {scenarios.map((item) => (
        <button type="button" key={item.id} aria-pressed={selectedId === item.id} onClick={() => onChange(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function AdvertisingStrategy({ scenario, onChange }) {
  return (
    <>
      <div className="container">
        <StageHeading stage="Этап 2 · Стратегия и семантика" title="Как поисковый запрос влияет на объявление и сайт">
          Собираю поисковые запросы в вашем регионе и группирую их по смыслу. Для каждой группы готовлю объявление, заголовок сайта и вопрос в форме.
        </StageHeading>
      </div>
      <div className="container bfl-sticky">
        <ScenarioSwitch selectedId={scenario.id} onChange={onChange} />
      </div>
      <div className="container stack bfl-strategy">
        <div className="bfl-method" key={scenario.id}>
          {scenarioSteps.map(([field, label]) => (
            <details key={label}>
              <summary>
                <span>{label}</span>
                <strong>{scenario[field]}</strong>
              </summary>
              <p>{scenario.reasons[field]}</p>
            </details>
          ))}
        </div>
        <StageCta stage="strategy" label="Обсудить поисковые запросы" />
      </div>
    </>
  )
}
