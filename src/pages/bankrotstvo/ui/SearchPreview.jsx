import { Section } from '../../../shared/ui'
import { StageHeading } from './StageHeading'
import { StageCta } from './StageCta'
import { Highlight, SiteMockup } from './SiteMockup'

export function SearchMockup({ scenario }) {
  return (
    <div className="bfl-preview__search">
      <div className="bfl-preview__brand"><span>Я</span>ндекс</div>
      <div className="bfl-preview__field">
        <textarea aria-label="Пример запроса в Яндексе" rows={2} value={scenario.query} readOnly />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
      </div>
      <div className="bfl-preview__source">Реклама · yurist.example</div>
      <p className="bfl-preview__headline"><Highlight text={scenario.headline} /></p>
      <p>{scenario.ad}</p>
    </div>
  )
}

export function SearchPreview({ scenario }) {
  return (
    <Section id="ad-preview" containerClassName="stack bfl-preview">
      <StageHeading stage="Этап 4 · От поиска до сайта" title="Как клиент пройдет от Яндекса на ваш сайт" />
      <div className="bfl-preview__screens" aria-live="polite">
        <figure>
          <figcaption>01 · Поиск и объявление</figcaption>
          <SearchMockup scenario={scenario} />
        </figure>
        <figure>
          <figcaption>02 · Первый экран после клика</figcaption>
          <SiteMockup scenario={scenario} highlight />
        </figure>
      </div>
      <StageCta stage="preview" label="Обсудить сайт и рекламу" />
    </Section>
  )
}
