import { spawn } from 'node:child_process'

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const port = 9333
const profile = `${process.env.TEMP}\\codex-sambo-layout-${Date.now()}`
const browser = spawn(edge, [
  '--headless', '--disable-gpu', '--no-first-run',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  'http://127.0.0.1:4173/#/'
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
let endpoint
for (let i = 0; i < 30; i += 1) {
  try {
    const pages = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json())
    endpoint = pages.find((page) => page.type === 'page')?.webSocketDebuggerUrl
    if (endpoint) break
  } catch {}
  await sleep(200)
}
if (!endpoint) {
  browser.kill()
  throw new Error('Could not connect to Edge DevTools')
}

const ws = new WebSocket(endpoint)
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true })
  ws.addEventListener('error', reject, { once: true })
})
let id = 0
const waiting = new Map()
ws.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (!message.id || !waiting.has(message.id)) return
  const { resolve, reject } = waiting.get(message.id)
  waiting.delete(message.id)
  message.error ? reject(message.error) : resolve(message.result)
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const messageId = ++id
  waiting.set(messageId, { resolve, reject })
  ws.send(JSON.stringify({ id: messageId, method, params }))
})

await send('Page.enable')
await send('Runtime.enable')
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `window.__qaErrors=[];addEventListener('error',e=>window.__qaErrors.push(e.message));addEventListener('unhandledrejection',e=>window.__qaErrors.push(String(e.reason)))`
})

const widths = [1440, 1200, 1199, 768, 767, 375]
const routes = ['/', '/company', '/products', '/products/board', '/products/box', '/business', '/support']
const results = []
for (const width of widths) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width <= 768 })
  for (const route of routes) {
    await send('Page.navigate', { url: `http://127.0.0.1:4173/#${route}` })
    await sleep(250)
    if (route === '/') await sleep(1800)
    const response = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `JSON.stringify((()=>{const root=document.documentElement;const vw=root.clientWidth;const offenders=[...document.querySelectorAll('body *')].map(el=>{const r=el.getBoundingClientRect();return {tag:el.tagName,cls:el.className||'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)}}).filter(x=>x.width>0&&(x.left<-.5||x.right>vw+.5)).slice(0,8);const hiddenReveals=[...document.querySelectorAll('.reveal')].filter(el=>getComputedStyle(el).opacity==='0').length;const brokenImages=[...document.images].filter(img=>img.complete&&img.naturalWidth===0).map(img=>img.src);return {clientWidth:vw,scrollWidth:root.scrollWidth,offenders,hiddenReveals,brokenImages,errors:window.__qaErrors||[]}})())`
    })
    results.push({ width, route, ...JSON.parse(response.result.value) })
  }
}
for (const result of results) console.log(JSON.stringify(result))
const failures = []
const evaluate = async (expression) => {
  const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.text)
  return response.result.value
}
for (const source of ['/', '/products']) {
  for (const [index, active] of ['편면', '양면', '이중양면', '제품 소개', '상자 전개도'].entries()) {
    await send('Page.navigate', { url: `http://127.0.0.1:4173/#${source}` })
    await sleep(250)
    await evaluate(`document.querySelectorAll('.tags a')[${index}].click()`)
    await sleep(250)
    const selected = await evaluate("document.querySelector('.filters [aria-pressed=true], .tabs [aria-selected=true]')?.textContent.trim()")
    if (selected !== active) failures.push(`${source} → ${active}: ${selected}`)
    if (index === 4) {
      await send('Page.reload')
      await sleep(900)
      const drawingsLoaded = await evaluate(`Promise.all([...document.querySelectorAll('img.box-drawing')].map(img => img.decode())).then(() => document.querySelectorAll('img.box-drawing').length === 3, () => false)`)
      if (!drawingsLoaded) failures.push('Drawing images after reload')
    }
    await evaluate('history.back()')
    await sleep(250)
    if (await evaluate('location.hash') !== '#' + source) failures.push(`Back to ${source}`)
  }
}
console.log(JSON.stringify({ categoryChecks: 10, failures }))
const failed = failures.length || results.some((result) => result.scrollWidth > result.clientWidth || result.offenders.length || (result.route === '/' && result.hiddenReveals) || result.brokenImages.length || result.errors.length)
ws.close()
browser.kill()
process.exitCode = failed ? 1 : 0
