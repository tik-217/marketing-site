let loading

function loadCaptcha() {
  if (window.smartCaptcha) return Promise.resolve(window.smartCaptcha)
  if (loading) return loading
  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const timer = setTimeout(fail, 12000)
    function fail() {
      clearTimeout(timer)
      script.remove()
      loading = undefined
      reject(new Error('SmartCaptcha unavailable'))
    }
    window.contactCaptchaReady = () => {
      clearTimeout(timer)
      resolve(window.smartCaptcha)
    }
    script.onerror = fail
    script.src = 'https://smartcaptcha.cloud.yandex.ru/captcha.js?render=onload&onload=contactCaptchaReady'
    script.async = true
    document.head.append(script)
  })
  return loading
}

export async function verifyVisitor(form, sitekey = import.meta.env?.VITE_SMARTCAPTCHA_SITE_KEY) {
  if (!sitekey) throw new Error('Missing SmartCaptcha key')
  const api = await loadCaptcha()
  if (!form.isConnected) throw new Error('Form closed')
  const container = document.createElement('div')
  document.body.append(container)
  const dialog = form.closest('dialog')
  let widget, timeout, hiddenTimer
  let suspended = false
  try {
    return await new Promise((resolve, reject) => {
      const fail = () => reject(new Error('SmartCaptcha failed'))
      timeout = setTimeout(fail, 120000)
      widget = api.render(container, {
        sitekey, hl: 'ru', invisible: true,
        callback: token => token ? resolve(token) : fail(),
      })
      for (const event of ['network-error', 'javascript-error', 'token-expired']) {
        api.subscribe(widget, event, fail)
      }
      api.subscribe(widget, 'challenge-visible', () => {
        // A modal dialog would make the challenge iframe outside it inert.
        if (dialog?.open) {
          suspended = true
          dialog.dataset.captchaSuspended = 'true'
          dialog.close()
        }
      })
      api.subscribe(widget, 'challenge-hidden', () => {
        hiddenTimer = setTimeout(fail, 1000)
      })
      api.execute(widget)
    })
  } finally {
    clearTimeout(timeout)
    clearTimeout(hiddenTimer)
    if (widget != null) api.destroy(widget)
    container.remove()
    if (suspended && dialog.isConnected && !dialog.open) dialog.showModal()
  }
}
