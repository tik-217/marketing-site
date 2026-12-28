import { scenarios } from './scenarios.js'

export function calculateMetrics({ spend, leads, qualified, consultations, contracts }) {
  const unitCost = (count) => count > 0 ? Math.round(spend / count) : null

  return {
    spend, leads, qualified, consultations, contracts,
    leadCost: unitCost(leads),
    qualifiedCost: unitCost(qualified),
    contractCost: unitCost(contracts),
  }
}

// Учебный пример. Суммы в рублях.
export const limit = 45000
export const cost = calculateMetrics({ spend: 60000, leads: 12, qualified: 4, consultations: 3, contracts: 1 })
export const mortgage = calculateMetrics({ spend: 60000, leads: 6, qualified: 5, consultations: 4, contracts: 2 })

const metricsById = { cost, mortgage }
export const columns = scenarios.map(({ id, label }) => ({ id, label, metrics: metricsById[id] }))

export const budgetRows = [
  { key: 'spend', label: 'Расходы', currency: true },
  { key: 'leads', label: 'Заявки' },
  { key: 'leadCost', label: 'Цена заявки', currency: true, highlight: true },
  { key: 'qualified', label: 'Целевые заявки' },
  { key: 'qualifiedCost', label: 'Цена целевой заявки', currency: true },
  { key: 'consultations', label: 'Консультации' },
  { key: 'contracts', label: 'Договоры' },
  { key: 'contractCost', label: 'Цена договора', currency: true, highlight: true },
]

const rubles = new Intl.NumberFormat('ru-RU')
export const formatRubles = (value) => value === null ? 'Нет данных' : rubles.format(value).replaceAll('\u00a0', ' ') + ' ₽'
