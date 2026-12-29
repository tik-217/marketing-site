import { useState } from 'react'
import { monthlyAdsFee } from '../../../entities/pricing/model/tariffs.js'
import { Section } from '../../../shared/ui'
import { estimate, example } from '../model/profitCalculator'
import { StageCta } from './StageCta'

const fields = [
  ['price', 'Средняя сумма договора'],
  ['caseCost', 'Расходы на ведение одного дела'],
  ['conversion', 'Конверсия из целевой заявки в договор'],
  ['budget', 'Бюджет на рекламу в месяц'],
  ['leadCost', 'Цена целевой заявки'],
]

const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const count = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })
const rubles = (value) => money.format(Math.round(value) || 0) + ' ₽'
const quantity = (value) => value > 0 && value < 0.01 ? 'Менее 0,01' : count.format(value)

function Forecast({ result }) {
  if (!result) return <p>Проверьте выделенные поля, чтобы увидеть расчет.</p>

  const { profit, contracts, spend, acquisition } = result
  const loss = Math.round(profit) < 0
  return (
    <dl className="bfl-calc__cards">
      <div>
        <dt>Сколько нужно вложить</dt>
        <dd>{rubles(spend)}</dd>
      </div>
      <div>
        <dt>Сколько клиентов получите в среднем</dt>
        <dd>{quantity(contracts)}</dd>
      </div>
      <div className="bfl-calc__profit" data-loss={loss}>
        <dt>{loss ? 'Сколько потеряете' : 'Сколько заработаете'}</dt>
        <dd>{rubles(profit)}</dd>
      </div>
      <div>
        <dt>Во сколько обойдется один договор</dt>
        <dd>{acquisition === null ? 'Нет договоров' : rubles(acquisition)}</dd>
      </div>
    </dl>
  )
}

export function ProfitCalculator() {
  const [values, setValues] = useState(example)
  const { result, errors } = estimate(values)

  return (
    <Section id="calculator" containerClassName="stack">
      <h2 className="section-heading">Сколько вы заработаете на рекламе банкротства?</h2>
      <div className="bfl-calc">
        <div className="bfl-calc__inputs">
          <div className="bfl-calc__summary">
            <h3>Ваши показатели</h3>
            <span className="bfl-calc__live" aria-hidden="true">
              {result ? `За месяц ${rubles(result.profit)}` : 'Проверьте значения'}
            </span>
          </div>
          {fields.map(([key, label]) => {
            const percent = key === 'conversion'
            const id = 'calc-' + key
            const hintId = key === 'leadCost' ? id + '-hint' : undefined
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
                    aria-describedby={errors[key] ? id + '-error' : hintId}
                    onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                    onFocus={(event) => event.target.select()}
                  />
                  <span aria-hidden="true">{percent ? '%' : '₽'}</span>
                </span>
                {hintId && (
                  <p className="bfl-calc__hint" id={hintId}>
                    Если не знаете цену заявки, оставьте {example.leadCost} ₽ для примера. Для вашего региона я подготовлю отдельный прогноз.
                  </p>
                )}
                {errors[key] && <small id={id + '-error'}>{errors[key]}</small>}
              </div>
            )
          })}
          <div>
            <label htmlFor="calc-fee">Ведение рекламы в месяц<span className="visually-hidden">, ₽</span></label>
            <span className="bfl-calc__field">
              <input id="calc-fee" value={money.format(monthlyAdsFee)} readOnly />
              <span aria-hidden="true">₽</span>
            </span>
          </div>
          <button type="button" onClick={() => setValues(example)}>Сбросить</button>
        </div>
        <div className="bfl-calc__output">
          <h3>Результат за месяц</h3>
          <div aria-live="polite" aria-atomic="true"><Forecast result={result} /></div>
          <h3>Узнайте стоимость заявки в вашем регионе</h3>
          <StageCta stage="calculator" label="Получить бесплатный расчет" />
        </div>
      </div>
    </Section>
  )
}
