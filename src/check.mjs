// Node.js 22+   node src/check.mjs [docs] [--external]
// 只讀取建置結果，預設離線。僅在指定 --external 時連至各站檢查 HTTP 狀態。
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import * as tls from 'node:tls'

const args = process.argv.slice(2)
const paths = args.filter(arg => arg !== '--external')
if (paths.length > 1 || paths[0]?.startsWith('-')) {
  console.error('用法：node src/check.mjs [目標目錄] [--external]')
  process.exit(2)
}

const root = resolve(paths[0] ?? 'docs')
const files = new Set()
const pages = new Map()
const references = []
const external = new Set()
const videos = []
const errors = new Set()
const fail = (file, reason) => errors.add(file + '　' + reason)
const read = file => readFileSync(join(root, file), 'utf8')
const indexFile = 'assets/search-index.js'

// 網頁連結使用正斜線，保留實際檔名大小寫，避免在 Windows 測試正常而部署後找不到檔案。
function inventory(prefix = '') {
  for (const item of readdirSync(join(root, prefix), { withFileTypes: true })) {
    const file = prefix + item.name
    if (item.isDirectory()) inventory(file + '/')
    if (!item.isFile()) continue
    files.add(file)
    if (/(?:^|\/)(?:網頁現況\/.*|(?:[1-9]|[12]\d|3[0-4]))\.jpe?g$/i.test(file)) {
      fail(file, '檔名與舊站截圖相符，請確認並排除舊站截圖')
    }
  }
}

function decode(text) {
  return text.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, key) =>
    ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" })[key])
}

function checkOldText(file, text) {
  if (/管理員|編輯首頁輪播照片|新增最新公告文章|最新公告\s*[-－]?\s*[1１]|(?:範例|測試)公告/.test(text)) {
    fail(file, '有舊版管理文字或範例公告')
  }
}

function cssLinks(file, css) {
  const pattern = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^'")]*?))\s*\)/gi
  for (const [, a, b, c] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(pattern)) {
    references.push({ file, url: a ?? b ?? c, kind: 'url' })
  }
}

// 依本網站模板讀取標籤及屬性，不執行 HTML 內的程式或搜尋索引。
function inspectPage(file) {
  const html = read(file).replace(/<!--[\s\S]*?-->/g, '').replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>')
  checkOldText(file, html.replace(/<[^>]*>/g, ' '))
  const ids = new Set()
  const heading = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
  const title = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)]
  const plain = value => decode(value?.replace(/<[^>]*>/g, '').trim() ?? '')
  const name = plain(heading[0]?.[1])
  if (heading.length !== 1 || !name || html.match(/<h1\b/gi)?.length !== 1) fail(file, '需要一個有文字的 h1')
  if (title.length !== 1 || !plain(title[0]?.[1]) || html.match(/<title\b/gi)?.length !== 1) fail(file, '需要一個有文字的 title')
  pages.set(file, { name, ids, links: new Set() })
  for (const [, tag, attrs] of html.matchAll(/<([a-z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
    for (const [, key, a, b, c] of attrs.matchAll(/\s([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      const kind = key.toLowerCase()
      const value = decode(a ?? b ?? c)
      if (kind === 'id') {
        if (!value || ids.has(value)) fail(file, '空白或重複的 id #' + value)
        ids.add(value)
      }
      if (kind === 'href' || kind === 'src') references.push({ file, url: value, kind, tag: tag.toLowerCase() })
      if (kind === 'style') cssLinks(file, value)
    }
  }
  for (const [, css] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) cssLinks(file, css)
}

function checkLink({ file, url, kind, tag }) {
  url = url.trim()
  if (!url || url === '#') return fail(file, kind + ' 為空白或空錨點')
  if (kind === 'href' && /^(tel|mailto):.+/i.test(url)) return
  if (kind !== 'href' && /^data:/i.test(url)) return
  if (/^https:\/\//i.test(url)) {
    const target = new URL(url)
    target.hash = ''
    if (kind === 'href') external.add(target.href)
    if (file === 'videos.html' && tag === 'a' && kind === 'href' &&
        target.hostname === 'www.tspccm.org.tw' && /^\/media\/\d+\/?$/.test(target.pathname)) {
      videos.push(target.pathname.split('/')[2])
    }
    return
  }
  // 模擬安裝在院方網站子目錄下，阻擋指向根目錄、磁碟路徑或跳出網站的連結。
  if (/^(?:\/|[a-z][\w+.-]*:)/i.test(url) || url.includes('\\')) return fail(file, '請使用相對路徑或 HTTPS　' + url)
  const base = 'https://example.invalid/unit/' + file.split('/').map(encodeURIComponent).join('/')
  const destination = new URL(url, base)
  if (!destination.pathname.startsWith('/unit/')) return fail(file, '指向網站目錄之外　' + url)
  const path = decodeURIComponent(destination.pathname.slice('/unit/'.length))
  const target = !path || path.endsWith('/') ? path + 'index.html' : path
  if (!files.has(target)) return fail(file, '找不到檔案或大小寫有誤　' + url)
  if (!pages.has(target)) return
  if (tag === 'a' && kind === 'href') pages.get(file).links.add(target)
  const id = decodeURIComponent(destination.hash.slice(1))
  if (id && !pages.get(target).ids.has(id)) fail(file, '找不到錨點　' + url)
}

function checkNavigation() {
  if (!pages.has('index.html')) return fail('index.html', '缺少首頁')
  const visited = new Set(['index.html'])
  for (const file of visited) {
    for (const next of pages.get(file).links) visited.add(next)
  }
  for (const file of pages.keys()) {
    if (!visited.has(file)) fail(file, '從首頁無法透過站內連結抵達')
  }
}

function checkSearch() {
  if (!files.has(indexFile)) return fail(indexFile, '缺少搜尋索引')
  const match = read(indexFile).match(/^\s*window\.RT_INDEX\s*=\s*(\[[\s\S]*\])\s*;?\s*$/)
  if (!match) return fail(indexFile, '索引格式不符，應為 window.RT_INDEX = [...]')
  let entries
  try { entries = JSON.parse(match[1]) }
  catch { return fail(indexFile, '無法解析索引 JSON') }
  checkOldText(indexFile, JSON.stringify(entries))
  const found = new Set()
  for (const entry of entries) {
    const file = entry?.id + '.html'
    if (!entry?.id || !pages.has(file)) fail(indexFile, '找不到對應網頁　' + file)
    else if (entry.title !== pages.get(file).name) fail(indexFile, '標題與 h1 不符　' + file)
    if (!entry.summary?.trim() || !/[。？！]$/.test(entry.summary)) fail(indexFile, '搜尋摘要必須是完整的句子　' + file)
    if (found.has(file)) fail(indexFile, '重複文章　' + file)
    found.add(file)
  }
  for (const file of pages.keys()) {
    if (file !== 'index.html' && !found.has(file)) fail(indexFile, '缺少文章　' + file)
  }
}

function checkLocal() {
  inventory()
  for (const file of files) {
    if (/\.html?$/i.test(file)) inspectPage(file)
    if (/\.css$/i.test(file)) cssLinks(file, read(file))
  }
  for (const ref of references) {
    try { checkLink(ref) }
    catch { fail(ref.file, '無法解析網址　' + ref.url) }
  }
  checkNavigation()
  checkSearch()
  if (videos.length !== 18 || new Set(videos).size !== 18) {
    fail('videos.html', '應有 18 個不同的學會影片連結，找到 ' + videos.length + ' 個，其中 ' + new Set(videos).size + ' 個不同')
  }
}

async function checkExternal() {
  const warnings = []
  // 合併作業系統信任的憑證，以支援使用院內憑證的網路。舊版 Node 沿用預設憑證。
  if (tls.getCACertificates && tls.setDefaultCACertificates) {
    const roots = new Set([...tls.getCACertificates('default'), ...tls.getCACertificates('system')])
    tls.setDefaultCACertificates([...roots])
  }
  console.log('外部連結檢查僅回報 HTTP 狀態，未檢查影片播放或網頁內容。')
  for (const url of external) {
    let result
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
      result = 'HTTP ' + response.status
      await response.body?.cancel()
      if (!response.ok) warnings.push([result, url])
    } catch (error) {
      result = error.cause?.code ?? error.name
      warnings.push([result, url])
    }
    console.log(result, url)
    await wait(400)
  }
  console.log('外部連結共 ' + external.size + ' 個，需複核 ' + warnings.length + ' 個。外部結果不影響本機檢查。')
  for (const [status, url] of warnings) console.warn('需複核', status, url)
}

try { checkLocal() }
catch (error) { fail(root, error.message) }
if (errors.size) {
  console.error('本機檢查未通過，共 ' + errors.size + ' 項問題。')
  for (const message of errors) console.error('• ' + message)
  process.exitCode = 1
} else {
  console.log('本機檢查通過，共 ' + pages.size + ' 頁、' + (pages.size - 1) + ' 篇索引文章、' +
    videos.length + ' 個影片連結、' + external.size + ' 個相異 HTTPS 連結。')
}
if (args.includes('--external')) await checkExternal()
