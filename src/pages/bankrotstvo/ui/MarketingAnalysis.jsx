import { Section } from '../../../shared/ui'
import { scenarios } from '../model/scenarios'
import { SearchMockup } from './SearchPreview'
import { StageHeading } from './StageHeading'

export function MarketingAnalysis() {
  return (
    <Section containerClassName="bfl-preview__screens">
      <StageHeading stage="Этап 1 · Маркетинговый анализ" title="Как я выбираю тему объявления">
        Клиенты спрашивают, сколько заплатят за все дело. У конкурентов указан только платеж за месяц.
      </StageHeading>
      <SearchMockup scenario={scenarios[0]} />
    </Section>
  )
}
