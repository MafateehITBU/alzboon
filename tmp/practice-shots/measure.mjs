import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const port = 9333
const child = spawn(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${port}`,
    '--user-data-dir=C:/Users/lenovo/OneDrive/Desktop/Mafateeh Clients Proj/alzboon/tmp/practice-shots/chrome-profile',
    'about:blank',
  ],
  { stdio: 'ignore' },
)

async function waitForDebugger() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`)
      if (res.ok) return res.json()
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Chrome debugger did not start')
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl)
    let id = 0
    const pending = new Map()
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const messageId = ++id
          ws.send(JSON.stringify({ id: messageId, method, params }))
          return new Promise((res, rej) => pending.set(messageId, { res, rej }))
        },
        close() {
          ws.close()
        },
      })
    })
    ws.addEventListener('error', reject)
    ws.addEventListener('message', (event) => {
      const data = JSON.parse(event.data)
      if (data.id && pending.has(data.id)) {
        const { res, rej } = pending.get(data.id)
        pending.delete(data.id)
        if (data.error) rej(new Error(JSON.stringify(data.error)))
        else res(data.result)
      }
    })
  })
}

async function inspect(url, width, height, file) {
  const created = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, {
    method: 'PUT',
  }).then((r) => r.json())
  const client = await connect(created.webSocketDebuggerUrl)
  await client.send('Page.enable')
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 800,
  })
  await client.send('Page.navigate', { url })
  await new Promise((r) => setTimeout(r, 3500))
  const metrics = await client.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const heading = document.getElementById('practice-title')
      const headingBox = heading?.getBoundingClientRect()
      const headingLines = heading ? Math.round(headingBox.height / parseFloat(getComputedStyle(heading).lineHeight)) : null
      const titles = [...document.querySelectorAll('#practice-title')].length
      const cards = [...document.querySelectorAll('article h3')].slice(0, 24).map((el) => {
        const style = getComputedStyle(el)
        const line = parseFloat(style.lineHeight) || 24
        return {
          text: el.textContent.trim(),
          height: Math.round(el.getBoundingClientRect().height),
          lines: Math.round(el.getBoundingClientRect().height / line),
          fontSize: style.fontSize,
          whiteSpace: style.whiteSpace,
          overflow: el.scrollWidth > el.clientWidth + 1,
        }
      })
      heading?.scrollIntoView({ block: 'center' })
      return {
        heading: heading
          ? {
              text: heading.textContent.trim(),
              height: Math.round(headingBox.height),
              lines: headingLines,
              whiteSpace: getComputedStyle(heading).whiteSpace,
              fontSize: getComputedStyle(heading).fontSize,
              width: Math.round(headingBox.width),
              scrollWidth: heading.scrollWidth,
              clientWidth: heading.clientWidth,
            }
          : null,
        cards,
      }
    })()`,
  })
  await new Promise((r) => setTimeout(r, 400))
  const shot = await client.send('Page.captureScreenshot', { format: 'png' })
  writeFileSync(file, Buffer.from(shot.data, 'base64'))
  client.close()
  await fetch(`http://127.0.0.1:${port}/json/close/${created.id}`)
  return metrics.result.value
}

try {
  await waitForDebugger()
  const enDesktop = await inspect(
    'http://localhost:3000/',
    1440,
    1100,
    'C:/Users/lenovo/OneDrive/Desktop/Mafateeh Clients Proj/alzboon/tmp/practice-shots/en-desktop-section.png',
  )
  const enMobile = await inspect(
    'http://localhost:3000/',
    390,
    900,
    'C:/Users/lenovo/OneDrive/Desktop/Mafateeh Clients Proj/alzboon/tmp/practice-shots/en-mobile-section.png',
  )
  const arDesktop = await inspect(
    'http://localhost:3000/ar',
    1440,
    1100,
    'C:/Users/lenovo/OneDrive/Desktop/Mafateeh Clients Proj/alzboon/tmp/practice-shots/ar-desktop-section.png',
  )
  console.log(JSON.stringify({ enDesktop, enMobile, arDesktop }, null, 2))
} finally {
  child.kill()
}
