import { monthlyAdsFee } from '../../../entities/pricing/model/tariffs.js'

export const example = {
  price: '150 000', margin: '80 000', conversion: '20',
  budget: '100 000', leadCost: '10 000', fee: monthlyAdsFee.toLocaleString('ru-RU'),
}

export function estimate(values) {
  const errors = {}
  const numbers = {}
  for (const key of Object.keys(example)) {
    const raw = String(values[key] ?? '').trim().replace(/\s/g, '').replace(',', '.')
    const percent = key === 'conversion'
    const valid = percent ? /^\d{1,3}(\.\d{1,2})?$/.test(raw) : /^\d{1,9}$/.test(raw)
    const value = Number(raw)
    if (!valid || (percent && value > 100)) {
      errors[key] = percent ? 'Укажите процент от 0 до 100' : 'Введите сумму в целых рублях'
    } else if (value === 0 && ['price', 'leadCost', 'budget'].includes(key)) {
      errors[key] = 'Укажите сумму больше нуля'
    }
    numbers[key] = value
  }

  const { price, margin, conversion, budget, leadCost, fee } = numbers
  if (!errors.price && !errors.margin && margin > price) {
    errors.margin = 'Прибыль не может превышать сумму договора'
  }
  if (Object.keys(errors).length) return { errors }

  // Дробные значения отражают средний прогноз. Округляем только при выводе.
  const leads = budget / leadCost
  const contracts = leads * conversion / 100
  const spend = budget + fee
  return {
    errors,
    result: {
      leads, contracts, spend,
      revenue: contracts * price,
      acquisition: contracts ? spend / contracts : null,
      profit: contracts * margin - spend,
      breakEven: margin ? Math.ceil(spend / margin) : null,
    },
  }
}
