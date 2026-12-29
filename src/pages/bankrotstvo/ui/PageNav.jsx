import { useRef, useState } from 'react'

export function PageNav() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  return (
    <nav className="bfl-nav" aria-label="Разделы страницы"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current.focus()
        }
      }}
    >
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="bfl-links"
        onClick={() => setOpen(!open)}>Меню <span aria-hidden="true">{open ? '−' : '+'}</span></button>
      <div id="bfl-links" onClick={() => setOpen(false)}>
        <a href="#cases">Кейсы</a>
        <a href="#calculator">Калькулятор</a>
        <a href="#steps">Как работаю</a>
        <a href="#prices">Стоимость</a>
        <a href="#audit">Получить расчет</a>
      </div>
    </nav>
  )
}
