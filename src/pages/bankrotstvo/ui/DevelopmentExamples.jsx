import { SiteMockup } from './SiteMockup'

const examplePhone = '+7 (9••) •••-••-42'

function FlowLines({ path }) {
  return (
    <svg className="bfl-flow-lines" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Journey({ scenario }) {
  return (
    <figure className="bfl-journey" aria-label="Два пути от объявления в Яндексе до заявки в CRM">
      <div className="bfl-journey__start">
        <h4>Клиент переходит из Яндекса</h4>
      </div>
      <FlowLines path="M50 0V12 M25 32V12H75V32" />
      <div className="bfl-journey__paths">
        <div className="bfl-journey__direct">
          <div className="bfl-journey__node">
            <h4>Готов к разговору</h4>
            <p>Сразу переходит к форме на первом экране</p>
          </div>
        </div>
        <span className="bfl-journey__or">или</span>
        <div>
          <h4 className="bfl-journey__node">Хочет разобраться</h4>
          <ol className="bfl-journey__steps">
            {scenario.beforeForm.map((step) => (
              <li className="bfl-journey__node" key={step}>{step}</li>
            ))}
            <li className="bfl-journey__node">Доходит до формы внизу страницы</li>
          </ol>
        </div>
      </div>
      <FlowLines path="M25 0V14H75V0 M50 14V32" />
      <div className="bfl-journey__form">
        <h4>Клиент заполняет форму</h4>
        <dl>
          <dt>{scenario.id === 'cost' ? 'Сумма задолженности' : scenario.question}</dt>
          <dd>{scenario.exampleAnswer}</dd>
          <dt>Телефон для связи</dt>
          <dd>{examplePhone}</dd>
        </dl>
      </div>
      <FlowLines path="M50 0V32" />
      <div className="bfl-journey__result">
        <h4>Новая заявка в CRM</h4>
      </div>
    </figure>
  )
}

function BlockSketch({ type }) {
  const layouts = {
    hero: <><path d="M10 15h55M10 21h41" strokeWidth="4" /><path d="M10 30h53M10 35h34" /><rect x="10" y="43" width="38" height="10" rx="3" /><rect x="75" y="11" width="35" height="42" rx="3" opacity=".3" /></>,
    cards: <><path d="M10 11h49" strokeWidth="4" /><path d="M10 20h47v34H10zM63 20h47v34H63z" opacity=".25" /><path d="M16 30h34M16 36h27M16 42h19M69 30h34M69 36h27M69 42h19" /></>,
    table: <><path d="M10 11h58" strokeWidth="4" /><path d="M10 23h100M10 34h100M10 45h100M10 56h100M76 23v33" opacity=".55" /></>,
    case: <><rect x="10" y="11" width="100" height="42" rx="4" opacity=".2" /><path d="M18 21h46" strokeWidth="4" /><path d="M18 30h79M18 36h70M18 42h44" /></>,
    profile: <><circle cx="27" cy="24" r="10" /><path d="M10 51a17 17 0 0 1 34 0zM54 19h49v3H54z" /><path d="M54 31h55M54 37h43M54 43h38" /></>,
    form: <><path d="M10 12h60" strokeWidth="4" /><path d="M10 21h47v12H10zM63 21h47v12H63z" fill="none" /><rect x="10" y="41" width="100" height="12" rx="3" /></>,
  }

  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
      {layouts[type]}
    </svg>
  )
}

function Prototype({ scenario }) {
  const blocks = [
    ['Первый экран', null, 'hero'],
    ...scenario.sections,
    ['Форма заявки', null, 'form'],
  ]

  return (
    <ol className="bfl-wire">
      {blocks.map(([title, text, type]) => (
        <li key={title}>
          <div className="bfl-wire__sketch"><BlockSketch type={type} /></div>
          <div className="bfl-wire__copy">
            <strong>{title}</strong>
            {text && <p>{text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function CopyExample({ scenario }) {
  return (
    <dl className="bfl-fields">
      <dt>Заголовок</dt><dd>{scenario.title}</dd>
      <dt>Пояснение</dt><dd>{scenario.lead}</dd>
      <dt>Текст кнопки</dt><dd>{scenario.action}</dd>
      <dt>Вопрос в форме</dt><dd>{scenario.question}</dd>
    </dl>
  )
}

function Devices({ scenario }) {
  return (
    <div className="bfl-devices">
      <SiteMockup scenario={scenario} />
      <SiteMockup scenario={scenario} />
    </div>
  )
}

function CrmExample({ scenario }) {
  return (
    <dl className="bfl-fields">
      <dt>Статус</dt><dd>Новая заявка</dd>
      <dt>Источник</dt><dd>Яндекс Директ · Поиск</dd>
      <dt>Группа объявлений</dt><dd>{scenario.label}</dd>
      <dt>{scenario.question}</dt><dd>{scenario.exampleAnswer}</dd>
      <dt>Телефон</dt><dd>{examplePhone}</dd>
    </dl>
  )
}

function Checks({ scenario }) {
  return (
    <ul className="bfl-checks">
      <li>Из объявления открывается страница по теме "{scenario.label}".</li>
      <li>Кнопка "{scenario.action}" ведет к форме и на телефоне, и на компьютере.</li>
      <li>После исправления ошибки в номере форму можно отправить.</li>
      <li>В CRM приходит одна заявка с ответом клиента и источником.</li>
      <li>Метрика учитывает цель только после успешной отправки.</li>
    </ul>
  )
}

function PublishedPage({ scenario }) {
  return <SiteMockup scenario={scenario} published />
}

const examples = {
  journey: Journey,
  prototype: Prototype,
  copy: CopyExample,
  design: SiteMockup,
  devices: Devices,
  crm: CrmExample,
  checks: Checks,
  published: PublishedPage,
}

export function DevelopmentExample({ id, scenario }) {
  const Example = examples[id]
  return <Example scenario={scenario} />
}
