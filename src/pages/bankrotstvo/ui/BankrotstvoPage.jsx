import { Helmet } from 'react-helmet-async'
import { cases } from '../../../entities/case'
import { homeTariffs } from '../../../entities/pricing'
import { contacts } from '../../../shared/config/contacts'
import { Seo } from '../../../shared/lib/seo'
import { LoopVideo, Section } from '../../../shared/ui'
import { CtaButton } from '../../../features/contact-cta'
import portrait from '../../../shared/assets/images/tigran-portrait.avif'
import portraitSmall from '../../../shared/assets/images/tigran-portrait-480.avif'
import { Audit } from '../../../widgets/audit'
import { Link } from 'react-router-dom'
import { PageNav } from './PageNav'
import { Footer } from '../../../widgets/footer'
import { Header } from '../../../widgets/header'
import { TrustRow } from '../../../widgets/hero'
import { TariffCards } from '../../../widgets/pricing'
import { Reviews } from '../../../widgets/reviews'
import { faq, situations, whoItems } from '../model/pageContent'
import { cta } from '../model/cta'
import { ProfitCalculator } from './ProfitCalculator'
import { Process } from './Process'

const TITLE = 'Реклама для юристов по банкротству в Яндекс Директе, Габулян Тигран'
const DESCRIPTION =
  'Свои заявки на банкротство физлиц из Яндекса вместо покупных лидов. Кабинет и сайт остаются у вас, реклама с учетом статьи 28.1 закона о рекламе'

function Hero() {
  return (
    <section className="hero">
      <Helmet>
        <link rel="preload" as="image" type="image/avif" href={portraitSmall} media="(max-width: 768px)" />
        <link rel="preload" as="image" type="image/avif" href={portrait} media="(min-width: 769px)" />
      </Helmet>
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__headline">Помогаю юристам по банкротству настроить поток заявок из Яндекса</h1>
          <p className="hero__lead">
              Если сайт уже есть, запущу рекламу примерно за 8 рабочих дней. В вашем кабинете будет видно, сколько стоит каждая заявка.
          </p>
          <div className="hero__cta">
            <CtaButton {...cta('s-bankrotstvo-hero')} label="Получить бесплатный разбор" className="btn--wrap" />
            <p className="hero__help">Отвечу в течение 30 минут.</p>
            <TrustRow compact />
          </div>
        </div>
        <picture>
          <source media="(max-width: 768px)" srcSet={portraitSmall} type="image/avif" />
          <img
            src={portrait}
            alt="Габулян Тигран"
            className="hero__portrait"
            width="606"
            height="808"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
    </section>
  )
}

function Situations() {
  return (
    <Section containerClassName="stack">
      <h2 className="section-heading">С чем ко мне приходят юристы по банкротству</h2>
      <ul className="situations-grid bfl-reasons">
        {situations.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
      <CtaButton {...cta('s-bankrotstvo-situations')} style={{ alignSelf: 'flex-start' }} />
    </Section>
  )
}

/** Тот же блок и те же классы, что "Со мной вы работаете напрямую" на главной: видео слева, справа заголовок и список. */
function Who() {
  return (
    <Section id="who" containerClassName="about">
      <div className="about__body">
        <h2 className="section-heading">Со мной вы работаете напрямую, без менеджера между нами</h2>
        <ul className="about__list">
          {whoItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="about__video">
        <LoopVideo className="about__video-el" />
      </div>
    </Section>
  )
}

const caseEmobil = cases.find((item) => item.id === 'emobil')
const legalCase = cases.find((item) => item.id === 'legal')

function CasesBlock() {
  return (
    <Section id="cases" containerClassName="stack">
      <h2 className="section-heading">Результаты рекламных кампаний</h2>
      <div className="bfl-cases">
        {[
          [legalCase, 'Более 3 млн ₽', 'выручки от трех клиентов'],
          [caseEmobil, 'Более 300 000 ₽', 'общая сумма заявок на установку станций'],
        ].map(([project, amount, description]) => (
          <Link className="bfl-case" key={project.id} to={`/cases/${project.slug}?from=bankrotstvo`}>
            <h3>{project.title}</h3>
            <strong>{amount}</strong>
            <p>{description}</p>
            <span>Посмотреть кейс <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

const tariffHref = () => '/bankrotstvo#audit'

function Price() {
  return (
    <Section id="prices" containerClassName="stack">
      <h2 className="section-heading">Стоимость сайта и рекламы</h2>
      <TariffCards tariffs={homeTariffs} getHref={tariffHref} sourcePrefix="s-bankrotstvo-tariff" />
      <div className="tariffs-foot">
        <p className="tariffs-foot__budget">Рекламный бюджет оплачиваете отдельно, на свой кабинет.</p>
      </div>
    </Section>
  )
}

function Faq() {
  return (
    <Section id="faq" containerClassName="stack stack--tight">
      <h2 className="section-heading">Цена заявки, сроки и чем это лучше покупки лидов</h2>
      <div className="faq-list">
        {faq.map(([question, answer]) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>{question}</span>
              <span className="faq-icon">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function BankrotstvoPage() {
  return (
    <>
      <Seo fullTitleText={TITLE} description={DESCRIPTION} path="/bankrotstvo" />
      <div className="bankrotstvo-page">
        <Header><PageNav /></Header>
        <main>
          <Hero />
          <Audit
            id="audit"
            pageName="/bankrotstvo"
            help="Отвечу за 30 минут. План пришлю в течение 2 часов."
            copy={{
              heading: 'Посчитаю, сколько будет стоить заявка на банкротство',
              lead: 'Бесплатно рассчитаю приемлемую стоимость заявки и ориентир по бюджету на данных Яндекса.',
            }}
          />
          <Situations />
          <CasesBlock />
          <Reviews id="reviews" compact />
          <ProfitCalculator />
          <Process />
          <Price />
          <Who />
          <Faq />
          <Audit
            id="region-budget"
            pageName="/bankrotstvo"
            help="Отвечу за 30 минут. План пришлю в течение 2 часов."
            copy={{
              heading: 'Рассчитаю бюджет на рекламу в вашем регионе',
              lead: 'Оставьте номер телефона. Уточню, где вы работаете и с какой суммы долга берете дела. Бесплатно рассчитаю, сколько заявок можно получить из Яндекса и по какой цене.',
            }}
          />
        </main>
        <Footer
          chat={{ href: contacts.bankruptcyChatUrl, label: contacts.bankruptcyCtaLabel, source: 's-bankrotstvo-footer' }}
        />
      </div>
    </>
  )
}
