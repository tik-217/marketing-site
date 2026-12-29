import test from 'node:test'
import assert from 'node:assert/strict'
import { verifyVisitor } from './smartCaptcha.js'

test('SmartCaptcha: ошибка, повторная попытка и восстановление диалога', async t => {
  const events = {}
  let callback, destroyed = 0, removed = 0
  const dialog = {
    dataset: {}, open: true, isConnected: true,
    close() { this.open = false },
    showModal() { this.open = true },
  }
  const form = { isConnected: true, closest: () => dialog }
  globalThis.document = { createElement: () => ({ remove() { removed++ } }), body: { append() {} } }
  globalThis.window = { smartCaptcha: {
    render(_, options) {
      assert.equal(options.invisible, true)
      callback = options.callback
      return 0
    },
    subscribe(_, name, handler) { events[name] = handler },
    execute() {
      if (!destroyed) return events['network-error']()
      events['challenge-visible']()
      assert.equal(dialog.open, false)
      events['challenge-hidden']()
      callback('single-use-token')
    },
    destroy(id) { assert.equal(id, 0); destroyed++ },
  } }
  t.after(() => { delete globalThis.window; delete globalThis.document })
  await assert.rejects(verifyVisitor(form, ''))
  await assert.rejects(verifyVisitor(form, 'test'))
  assert.equal(await verifyVisitor(form, 'test'), 'single-use-token')
  assert.equal(dialog.open, true)
  assert.equal(destroyed, 2)
  assert.equal(removed, 2)
})
