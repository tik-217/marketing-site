import { useState } from 'react'
import { Section } from '../../../shared/ui'
import { scenarios } from '../model/scenarios'
import { MarketingAnalysis } from './MarketingAnalysis'
import { AdvertisingStrategy } from './AdvertisingStrategy'
import { SiteDevelopment } from './SiteDevelopment'
import { SearchPreview } from './SearchPreview'
import { CampaignLaunch } from './CampaignLaunch'
import { BudgetComparison } from './BudgetComparison'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'

export function Process() {
  const [scenarioId, setScenarioId] = useState('cost')
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0]

  return (
    <>
      <MarketingAnalysis />
      <div className="section bfl-process">
        <AdvertisingStrategy scenario={scenario} onChange={setScenarioId} />
        <Section id="site-development" containerClassName="stack">
          <StageHeading stage="Этап 3 · Разработка сайта" title="Как я проектирую и собираю сайт" />
          <SiteDevelopment scenario={scenario} />
          <StageCta stage="site" label="Обсудить разработку сайта" />
        </Section>
        <SearchPreview key={scenario.id} scenario={scenario} />
      </div>
      <CampaignLaunch />
      <BudgetComparison />
    </>
  )
}
