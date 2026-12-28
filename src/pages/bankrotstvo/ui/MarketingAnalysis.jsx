import { bankruptcyWalkthrough } from '../../../entities/case'
import { Section } from '../../../shared/ui'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'

function AnalysisExamples() {
  return (
    <div className="bfl-docs">
      <h3>Фрагменты анализа для юридической фирмы</h3>
      <div>
        {bankruptcyWalkthrough.screens[0].steps.map(({ image, previewLabel }) => (
          <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer">
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width="1600" height="1004" />
            <span>{previewLabel} <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function MarketingAnalysis() {
  return (
    <Section id="steps" containerClassName="stack">
      <StageHeading stage="Этап 1 · Маркетинговый анализ" title="Как я определяю, что предложить вашим клиентам">
        Разбираем последние заявки. О чем клиенты спрашивали на первом звонке?
        Почему одни подписали договор, а другие отказались? Сравниваю предложения конкурентов
        в вашем регионе и выбираю, какие преимущества вашей фирмы показать в рекламе.
      </StageHeading>
      <AnalysisExamples />
      <StageCta stage="analysis" label="Получить бесплатный разбор" />
    </Section>
  )
}
