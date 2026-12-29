import assert from 'node:assert/strict'
import { test } from 'node:test'
import { estimate, example } from '../model/profitCalculator.js'

const calculate = (changes) => estimate({ ...example, price: '150 000', budget: '100 000', ...changes })

test('пример при открытии калькулятора учитывает расходы на четыре дела и ведение рекламы', () => {
  assert.deepEqual(estimate(example).result, {
    contracts: 4, spend: 240000, acquisition: 60000, profit: 280000,
  })
})

test('расходы на дело учитываются по каждому договору, ведение рекламы один раз', () => {
  assert.deepEqual(calculate({}).result, {
    contracts: 2, spend: 140000,
    acquisition: 70000, profit: 20000,
  })
})

test('при дробной конверсии прогноз до расчета прибыли не округляется', () => {
  const { result } = calculate({ conversion: '12,5' })
  assert.equal(result.contracts, 1.25)
  assert.equal(result.profit, -40000)
  assert.equal(result.acquisition, 112000)
})

test('без договоров убыток равен расходам на маркетинг', () => {
  const { result } = calculate({ conversion: '0' })
  assert.equal(result.acquisition, null)
  assert.equal(result.profit, -result.spend)
})

test('некорректные данные останавливают расчет', () => {
  for (const [key, value] of Object.entries({
    price: '', caseCost: '-1', budget: '-1', leadCost: '0', conversion: '100,01',
  })) {
    const { errors, result } = calculate({ [key]: value })
    assert.ok(errors[key])
    assert.equal(result, undefined)
  }
})

test('изменение стоимости дела и цены договора влияет на прибыль', () => {
  assert.equal(calculate({ price: '160000', caseCost: '60000' }).result.profit, 60000)
  assert.equal(calculate({ caseCost: '160000' }).result.profit, -160000)
})

test('ввод пользователя не меняет тариф ведения рекламы', () => {
  assert.deepEqual(calculate({ fee: '0' }), calculate({}))
})
