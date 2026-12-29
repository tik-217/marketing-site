import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { sendTelegramMessage } from '../../../shared/api/telegram'
import { verifyVisitor } from '../../../shared/api/smartCaptcha'
import { reachGoal } from '../../../shared/lib/analytics/goals'
import { Button } from '../../../shared/ui'

const errorMessages = {
  phone: 'Введите номер телефона: от 10 до 15 цифр.',
  consent: 'Подтвердите согласие на обработку персональных данных.',
  captcha: 'Не удалось пройти проверку. Попробуйте еще раз или позвоните по номеру +7 918 022-09-01.',
  submit: 'Не удалось отправить. Позвоните по номеру +7 918 022-09-01.',
}

export function ContactForm({ id, btnText = 'Получить бесплатный разбор', help = 'Отвечу в течение 30 минут.', pageName, topic }) {
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const submittingRef = useRef(false)
  const errorId = `${id}-error`

  async function handleSubmit(event) {
    event.preventDefault()
    if (submittingRef.current || sent) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const contact = formData.get('phone')?.toString().trim()
    const digitCount = contact?.replace(/\D/g, '').length ?? 0
    if (!contact || !/^[+0-9().\s-]+$/.test(contact) || digitCount < 10 || digitCount > 15) {
      setError('phone')
      form.elements.phone.focus()
      return
    }
    if (!formData.has('consent')) {
      setError('consent')
      form.elements.consent.focus()
      return
    }

    submittingRef.current = true
    setIsSubmitting(true)
    setError('')
    let captchaToken
    try {
      captchaToken = await verifyVisitor(form)
      if (!form.isConnected || !form.elements.consent.checked) return
      const message = [
        'Новая заявка с сайта',
        pageName && `Страница: ${pageName}`,
        topic && `Тема: ${topic}`,
        `Телефон: ${contact}`,
      ].filter(Boolean).join('\n')
      await sendTelegramMessage(message, captchaToken)
      setSent(true)
      reachGoal('form_submit')
    } catch {
      setError(captchaToken ? 'submit' : 'captcha')
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  function handleChange(event) {
    if (event.target.name === error) setError('')
  }

  return (
    <form className="audit-form" method="post" action="#" onSubmit={handleSubmit} onChange={handleChange} noValidate>
        {sent ? (
          <div className="stack" style={{ gap: 'var(--space-3)', padding: '24px 0' }}>
            <h3 className="audit-form__success-title">Получил. Отвечу в течение 30 минут в рабочее время</h3>
          </div>
        ) : (
          <>
            {pageName && <input type="hidden" name="page" value={pageName} />}
            <input
              id={`${id}-contact`}
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Номер телефона"
              className="audit-form__input"
              required
              maxLength={24}
              aria-invalid={error === 'phone' || undefined}
              aria-describedby={error === 'phone' ? errorId : undefined}
            />
            <label className="audit-form__consent">
              <input
                type="checkbox"
                name="consent"
                required
                aria-invalid={error === 'consent' || undefined}
                aria-describedby={error === 'consent' ? errorId : undefined}
              />
              <span>
                Согласен на обработку персональных данных и принимаю{' '}
                <Link to="/privacy" target="_blank" rel="noopener noreferrer">
                  политику
                </Link>
              </span>
            </label>
            <Button as="button" type="submit" block className="audit-form__submit" disabled={isSubmitting}>
              {isSubmitting ? 'Отправляю…' : btnText}
            </Button>
            {error ? (
              <p id={errorId} role="alert" className="audit-form__help" style={{ color: 'var(--accent-700, var(--accent))' }}>
                {errorMessages[error]}
              </p>
            ) : (
              <p className="audit-form__help">{help}</p>
            )}
          </>
        )}
    </form>
  )
}
