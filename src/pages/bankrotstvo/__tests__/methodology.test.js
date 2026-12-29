import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { scenarios, scenarioSteps } from '../model/scenarios.js'
import { developmentSteps } from '../model/developmentSteps.js'
import { calculateMetrics, formatRubles } from '../model/budgetComparison.js'

let server
let page
let AdvertisingStrategy, SearchPreview, DevelopmentExample

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  page = render('/bankrotstvo')
  const load = (name) => server.ssrLoadModule('/src/pages/bankrotstvo/ui/' + name + '.jsx')
  ;({ AdvertisingStrategy } = await load('AdvertisingStrategy'))
  ;({ SearchPreview } = await load('SearchPreview'))
  ;({ DevelopmentExample } = await load('DevelopmentExamples'))
})

after(async () => { await server.close() })

const markup = (Component, props) => renderToStaticMarkup(createElement(Component, props))

test('все шесть этапов с заголовками идут по порядку', () => {
  const headings = [...page.matchAll(/class="bfl-stage">Этап (\d) · ([^<]+)<\/span><h3[^>]*>([^<]+)<\/h3>/g)]
  assert.deepEqual(headings.map((item) => Number(item[1])), [1, 2, 3, 4, 5, 6])
  assert.equal(headings[2][2], 'Разработка сайта')
  assert.equal(headings[2][3], 'Как я проектирую и собираю сайт')
  const analysis = page.split('Этап 1 ·')[1].split('Этап 2 ·')[0]
  assert.match(analysis, /<textarea[^>]*aria-label="Пример запроса в Яндексе"/)
  assert.ok(analysis.includes(scenarios[0].query))
  assert.equal(analysis.replace(/<\/?mark>/g, '').split(scenarios[0].headline).length - 1, 1)
  assert.ok(analysis.includes(scenarios[0].ad))
  assert.doesNotMatch(analysis, /<img|<dialog|bfl-preview__site/)
})

test('при открытии выбраны стоимость и путь клиента, все пояснения и FAQ свернуты', () => {
  assert.ok(page.includes('aria-pressed="true">Стоимость процедуры'))
  assert.match(page, /aria-pressed="true"><span>01<\/span>Путь клиента/)
  assert.match(page, /<option value="journey" selected=""/)
  assert.equal((page.match(/<details class="faq-item">/g) ?? []).length, 5)
  assert.doesNotMatch(page, /<details[^>]*\bopen\b/)
})

for (const scenario of scenarios) {
  test(scenario.label + ' сохраняет связь запроса, объявления и сайта', () => {
    const strategy = markup(AdvertisingStrategy, { scenario })
    const preview = markup(SearchPreview, { scenario })
    assert.equal(strategy.match(/aria-pressed="true"/g).length, 1)
    assert.ok(strategy.includes('aria-pressed="true">' + scenario.label))
    assert.equal(strategy.match(/<details>/g).length, 4)
    for (const [field] of scenarioSteps) {
      assert.ok(strategy.includes(scenario[field]))
      if (field !== 'question') assert.ok(preview.replace(/<\/?mark>/g, '').includes(scenario[field]))
    }
    assert.equal(preview.match(/<mark>/g).length, 2)
    assert.ok(preview.includes(scenario.action))
    assert.ok(!preview.includes('₽'))
  })

  test(scenario.label + ' отображает все восемь примеров разработки', () => {
    const samples = Object.fromEntries(developmentSteps.map(({ id }) =>
      [id, markup(DevelopmentExample, { id, scenario })]))
    assert.equal(Object.keys(samples).length, 8)
    assert.ok(samples.crm.includes(scenario.question))
    assert.ok(samples.crm.includes(scenario.exampleAnswer))
    assert.ok(scenario.title.trim())
    const [paths, form] = samples.journey.split('class="bfl-journey__form"')
    assert.ok(form.includes(scenario.exampleAnswer))
    assert.ok(form.includes('Телефон для связи'))
    assert.ok(form.includes('+7 (9••) •••-••-42'))
    const steps = [...paths.matchAll(/<li class="bfl-journey__node">([^<]+)<\/li>/g)]
    assert.deepEqual(steps.map((match) => match[1]), [...scenario.beforeForm, 'Доходит до формы внизу страницы'])
    for (const sample of [paths, samples.prototype]) {
      for (const text of [scenario.title, scenario.question, scenario.action, scenario.exampleAnswer]) {
        assert.ok(!sample.includes(text))
      }
      assert.ok(!sample.includes('<p></p>'))
    }
    assert.equal(samples.journey.match(/class="bfl-flow-lines"/g).length, 3)
    assert.equal(samples.prototype.match(/class="bfl-wire__sketch"/g).length, scenario.sections.length + 2)
    assert.ok(samples.copy.includes(scenario.question))
    assert.ok(samples.design.includes(scenario.title))
    assert.equal(samples.devices.match(/class="bfl-preview__site"/g).length, 2)
    assert.ok(samples.checks.includes(scenario.action))
    assert.ok(samples.published.includes(scenario.sections[0][0]))
  })
}

test('цены пересчитываются по расходам, нулевое количество не дает бесконечность', () => {
  const result = calculateMetrics({ spend: 50000, leads: 12, qualified: 5, consultations: 3, contracts: 0 })
  assert.equal(result.leadCost, 4167)
  assert.equal(result.qualifiedCost, 10000)
  assert.equal(result.contractCost, null)
  assert.equal(formatRubles(result.contractCost), 'Нет данных')
  assert.equal(formatRubles(0), '0 ₽')
  assert.ok(page.includes('<strong>30 000 ₽</strong>'))
  assert.ok(page.includes('<strong>5 000 ₽</strong>'))
})

test('кнопки заявки с темой и меткой аналитики стоят только после этапов 2, 4 и 6', () => {
  const stages = page.split('class="bfl-stage"').slice(1)
  const sources = [null, 'strategy', null, 'preview', null, 'process']
  assert.equal(stages.length, sources.length)
  stages.forEach((stage, index) => {
    const buttons = [...stage.matchAll(/<a ([^>]*bfl-stage-cta[^>]*)>([^<]+)<\/a>/g)]
    assert.equal(buttons.length, sources[index] ? 1 : 0)
    if (!sources[index]) return
    const [, attrs, label] = buttons[0]
    assert.ok(attrs.includes('href="/bankrotstvo#audit"'))
    assert.ok(attrs.includes(`data-cta="bankrotstvo-${sources[index]}"`))
    assert.ok(attrs.includes(`data-dialog-title="${label}"`))
  })
})

test('калькулятор стоит перед методологией, тарифы после нее', () => {
  const markers = ['id="audit"', 'bfl-reasons', 'id="cases"', 'id="reviews"', 'id="calculator"',
    'id="steps"', 'Этап 6', 'id="prices"', 'id="who"', 'id="faq"', 'id="region-budget"']
  let previous = -1
  for (const marker of markers) {
    const index = page.indexOf(marker)
    assert.ok(index > previous, marker)
    previous = index
  }
  assert.ok(page.includes('data-cta="bankrotstvo-calculator"'))
})
