import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { loadEnvFile } from 'node:process'

if (existsSync('.env')) loadEnvFile('.env')

const token = process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN
const chatId = process.env.TELEGRAM_CHAT_ID || process.env.VITE_TELEGRAM_CHAT_ID
if (!token || !chatId) throw new Error('Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID for the server contact form')
const captchaSecret = process.env.SMARTCAPTCHA_SERVER_KEY?.trim()
const siteKey = process.env.VITE_SMARTCAPTCHA_SITE_KEY?.trim()
if (process.env.GITHUB_ACTIONS || captchaSecret || siteKey) {
  if (!/^ysc1_[\w-]+$/.test(siteKey || '') || !captchaSecret || captchaSecret === 'undefined' || siteKey === captchaSecret) throw new Error('Check SmartCaptcha keys')
}
const encoded = Buffer.from(JSON.stringify({ token, chat_id: chatId, captchaSecret })).toString('base64')
mkdirSync('dist/api', { recursive: true })
writeFileSync('dist/api/contact-config.php', `<?php return json_decode(base64_decode('${encoded}'), true);\n`, { mode: 0o600 })
