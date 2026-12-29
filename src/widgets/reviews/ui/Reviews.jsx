import { useEffect, useRef, useState } from 'react'
import { isReviewsVisible, reviewsConfig } from '../../../shared/config/reviews'
import { Section } from '../../../shared/ui'

// Настоящие отзывы с Профи.ру, тексты без правок. Строка "Стоимость работ" и сумма из отзыва не показываются.
const reviews = [
  {
    name: 'Андрей',
    date: '20 ноября 2026',
    rating: 5,
    text: 'Обратились за помощью с рекламой зарядных станций для электромобилей. Он предложил несколько вариантов продвижения. После согласования, настроил кабинет и делал ежедневный отчет по кампаниям, чтобы бюджет уходил в нужное русло.\n\nТигран все объясняет понятным языком и рассказывает в отчетах о каждом шаге. За первый месяц мы получили две целевые заявки. Спасибо за помощь!',
  },
  {
    name: 'Андрей Барс Консалт',
    date: '12 октября 2026',
    rating: 5,
    text: 'Начали работать с Тиграном по 2 проектам компании - специалист внимательный, вежливый, владеет инструментами Я.Директ и нейросетями на профессиональном уровне, есть опыт в разработке, широкий кругозор.',
  },
  {
    name: 'Артем',
    date: '9 октября 2026',
    rating: 5,
    text: 'Все прошло отлично! Будем сотрудничать!',
  },
]

function Stars({ rating }) {
  const label = `Оценка ${String(rating).replace('.', ',')} из 5`
  return (
    <span className="review-card__stars" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, rating - (n - 1)))
        return (
          <span className="review-card__star" key={n} style={{ '--fill': `${fill * 100}%` }} aria-hidden="true">
            ★
          </span>
        )
      })}
    </span>
  )
}

function ReviewExcerpt({ text }) {
  const quote = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [clipped, setClipped] = useState(false)

  useEffect(() => {
    const element = quote.current
    const observer = new ResizeObserver(() => {
      if (!expanded) setClipped(element.scrollHeight > element.clientHeight + 1)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [expanded])

  return (
    <>
      <blockquote ref={quote} className="review-card__text" data-expanded={expanded}>{text}</blockquote>
      {clipped && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Свернуть' : 'Читать полностью'}
        </button>
      )}
    </>
  )
}

export function Reviews({ id, config = reviewsConfig, compact = false }) {
  if (!isReviewsVisible(config)) return null

  return (
    <Section id={id} containerClassName="stack">
      <h2 className="section-heading">Эти отзывы клиенты оставили на Профи.ру</h2>
      <div className="reviews-grid">
        {reviews.map((item) => (
          <figure className="review-card" key={item.name}>
            <div className="review-card__top">
              <Stars rating={item.rating} />
              <span className="review-card__date">{item.date}</span>
            </div>
            <figcaption className="review-card__name">{item.name}</figcaption>
            {compact ? <ReviewExcerpt text={item.text} /> : <blockquote className="review-card__text">{item.text}</blockquote>}
          </figure>
        ))}
      </div>
      <a
        className="reviews-link"
        href={String(config.profileUrl).trim()}
        target="_blank"
        rel="noopener noreferrer"
      >
        Все отзывы на Профи.ру <span aria-hidden="true">→</span>
      </a>
    </Section>
  )
}
