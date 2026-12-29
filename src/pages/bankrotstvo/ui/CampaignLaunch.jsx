import { Section } from '../../../shared/ui'
import { StageHeading } from './StageHeading'

const checks = [
  ['Настройка показов', 'Регионы работы фирмы', 'Бюджет на рекламу', 'Минус-фразы для лишних запросов'],
  ['Проверка объявлений', 'Условия совпадают с сайтом', 'Есть предупреждение о последствиях банкротства', 'Модерация пройдена'],
  ['После запуска', 'Показы начались', 'Первые запросы подходят фирме', 'Заявки в CRM сверены с целями Метрики'],
]

export function CampaignLaunch() {
  return (
    <Section id="campaign-launch" containerClassName="stack">
      <StageHeading stage="Этап 5 · Запуск рекламы" title="Что я проверяю при запуске Яндекс Директа" />
      <ol className="bfl-launch">
        {checks.map(([title, ...items]) => (
          <li key={title}>
            <h4>{title}</h4>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
