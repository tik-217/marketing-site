import { Section } from '../../../shared/ui'
import { budgetRows, columns, formatRubles, limit, cost, mortgage } from '../model/budgetComparison'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'

export function BudgetComparison() {
  return (
    <Section id="budget" containerClassName="stack">
      <StageHeading stage="Этап 6 · Аналитика и оптимизация" title="Как я решаю, куда направить бюджет" />
      <div className="bfl-budget">
        <table aria-label="Сравнение расходов на рекламу по двум группам запросов">
          <thead>
            <tr>
              <th scope="col">Группа запросов</th>
              {columns.map(({ id, label }) => <th scope="col" key={id}>{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {budgetRows.map(({ label, key, currency, highlight }) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                {columns.map(({ id, metrics }) => {
                  const value = metrics[key]
                  const display = currency ? formatRubles(value) : value
                  const best = highlight && value !== null && columns.every((col) => col.metrics[key] === null || value <= col.metrics[key])
                  return <td key={id}>{best ? <strong>{display}</strong> : display}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bfl-decision">
        <h4>По ипотеке заявка вдвое дороже, а договор вдвое дешевле</h4>
        <p>По ипотеке договор стоит {formatRubles(mortgage.contractCost)} при лимите {formatRubles(limit)}. Эту группу я бы расширил постепенно. По запросам о цене сначала проверил бы, почему {cost.leads - cost.qualified} из {cost.leads} заявок не подошли.</p>
      </div>
      <StageCta stage="process" label="Получить бесплатный разбор" />
    </Section>
  )
}
