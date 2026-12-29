import { useState } from 'react'
import { Section } from '../../../shared/ui'
import { estimate, example } from '../model/profitCalculator'
import { StageCta } from './StageCta'

const fields = [
  ['price', 'Средняя сумма договора'],
  ['margin', 'Прибыль с дела до оплаты маркетинга'],
  ['conversion', 'Доля целевых заявок, дошедших до договора'],
  ['budget', 'Бюджет на рекламу в месяц'],
  ['leadCost', 'Цена целевой заявки'],
  ['fee', 'Ведение рекламы в месяц'],
]

const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const count = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })
const rubles = (value) => money.format(Math.round(value) || 0) + ' ₽'
const quantity = (value) => value > 0 && value < 0.01 ? 'Менее 0,01' : count.format(value)

function Forecast({ result }) {
  if (!result) return <p>Проверьте выделенные поля, чтобы увидеть расчет.</p>

  const { profit, leads, contracts, spend, acquisition, revenue, breakEven } = result
  const loss = profit < -0.5
  const rows = [
    ['Целевых заявок', quantity(leads)],
    ['Договоров в среднем', quantity(contracts)],
    ['Сумма договоров', rubles(revenue)],
    ['Реклама и ведение', rubles(spend)],
    ['Стоимость привлечения клиента', acquisition === null ? 'Нет договоров' : rubles(acquisition)],
    ['Договоров для окупаемости', breakEven ?? 'Не окупится'],
  ]
  return (
    <>
      <h3>{loss ? 'Убыток' : 'Прибыль'} после расходов на маркетинг</h3>
      <strong className="bfl-calc__total" data-loss={loss}>{rubles(profit)}</strong>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>Учитываю полную сумму договоров по заявкам за месяц. При рассрочке деньги поступят частями.</p>
    </>
  )
}

export function ProfitCalculator() {
  const [values, setValues] = useState(example)
  const { result, errors } = estimate(values)

  return (
    <Section id="calculator" containerClassName="stack">
      <div>
        <h2 className="section-heading">Сколько останется после оплаты рекламы и ведения</h2>
        <p className="bfl-calc__intro">Для примера взял условные цифры. Подставьте свои данные за месяц. Из суммы договора вычтите налоги и расходы на дело, чтобы получить прибыль до оплаты маркетинга.</p>
      </div>
      <div className="bfl-calc">
        <div className="bfl-calc__inputs">
          {fields.map(([key, label]) => {
            const percent = key === 'conversion'
            const id = 'calc-' + key
            return (
              <div key={key}>
                <label htmlFor={id}>{label}<span className="visually-hidden">{percent ? ', %' : ', ₽'}</span></label>
                <span className="bfl-calc__field">
                  <input
                    id={id}
                    inputMode={percent ? 'decimal' : 'numeric'}
                    value={values[key]}
                    onBlur={() => {
                      if (!percent && !errors[key]) {
                        setValues({ ...values, [key]: money.format(Number(values[key].replace(/\s/g, ''))) })
                      }
                    }}
                    aria-invalid={Boolean(errors[key])}
                    aria-describedby={errors[key] ? id + '-error' : undefined}
                    onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                    onFocus={(event) => event.target.select()}
                  />
                  <span aria-hidden="true">{percent ? '%' : '₽'}</span>
                </span>
                {errors[key] && <small id={id + '-error'}>{errors[key]}</small>}
              </div>
            )
          })}
          <button type="button" onClick={() => setValues(example)}>Вернуть пример</button>
        </div>
        <div className="bfl-calc__output">
          <div aria-live="polite" aria-atomic="true"><Forecast result={result} /></div>
          <StageCta stage="calculator" label="Рассчитать бюджет для моего региона" />
        </div>
      </div>
    </Section>
  )
}
