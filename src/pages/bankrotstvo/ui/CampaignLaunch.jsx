import { Section } from '../../../shared/ui'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'

export function CampaignLaunch() {
  return (
    <Section id="campaign-launch" containerClassName="stack">
      <StageHeading stage="Этап 5 · Запуск рекламы" title="Как я запускаю рекламу в Яндекс Директе" />
      <ol className="bfl-launch">
        <li><h3>Настраиваю показы</h3><p>Выбираю регионы, в которых вы берете дела. Задаю бюджет и добавляю минус-фразы, чтобы отсечь неподходящие запросы.</p></li>
        <li><h3>Проверяю объявления</h3><p>Сверяю тексты с условиями на сайте, проверяю предупреждение о последствиях банкротства и отправляю объявления на модерацию.</p></li>
        <li><h3>Запускаю кампанию</h3><p>После модерации включаю показы. Проверяю первые поисковые запросы и сверяю заявки в CRM с целями в Метрике.</p></li>
      </ol>
      <StageCta stage="launch" label="Рассчитать бюджет на запуск" />
    </Section>
  )
}
