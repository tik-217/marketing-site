import assert from 'node:assert/strict'
import { test } from 'node:test'
import { estimate, example } from '../model/profitCalculator.js'

const calculate = (changes) => estimate({ ...example, ...changes })

test('учитывает ведение один раз и считает прибыль по марже, а выручку по сумме договора', () => {
  assert.deepEqual(calculate({ fee: '40 000' }).result, {
    leads: 10, contracts: 2, spend: 140000, revenue: 300000,
    acquisition: 70000, profit: 20000, breakEven: 2,
  })
})

test('при дробной конверсии прогноз до расчета прибыли не округляется', () => {
  const { result } = calculate({ conversion: '12,5', fee: '0' })
  assert.equal(result.contracts, 1.25)
  assert.equal(result.profit, 0)
  assert.equal(result.acquisition, 80000)
})

test('без договоров нет цены клиента, а без прибыли с дела нет окупаемости', () => {
  const { result } = calculate({ conversion: '0', margin: '0' })
  assert.equal(result.acquisition, null)
  assert.equal(result.breakEven, null)
  assert.equal(result.profit, -result.spend)
})

test('некорректные данные останавливают расчет', () => {
  for (const [key, value] of Object.entries({
    price: '', margin: '150001', budget: '-1', leadCost: '0', conversion: '100,01', fee: 'нет',
  })) {
    const { errors, result } = calculate({ [key]: value })
    assert.ok(errors[key])
    assert.equal(result, undefined)
  }
})
