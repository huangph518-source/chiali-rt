import {pictogram} from './icons.mjs'
import department from './department.mjs'
import academic from './academic.mjs'
import education from './education.mjs'
import summaries from './summaries.mjs'

const pages = [...department, ...academic, ...education]
const internship = {
  title: '實習生專區', en: 'Clinical Internship',
  ids: ['students','courses','training','assessment','resources']
}
const groups = [
  ['最新公告','News', ['news']],
  ['單位介紹','About Us', ['about','mission','organization','role','services']],
  ['醫療團隊','Our Team', ['team','therapists']],
  ['教學研究','Education &amp; Research', ['teaching','activities','research']],
  ['醫療品質','Quality of Care', ['quality','prizes','honors']],
  ['衛教園地','Health Education', ['education','copd','videos','ids','ward','decision']]
].map(([title,en,ids]) => ({ title,en,ids }))
const byId = Object.fromEntries(pages.map(item => [item.id,item]))
const groupOf = id => internship.ids.includes(id) ? internship : groups.find(g => g.ids.includes(id))
const sectionOf = id => groupOf(id).title
const title = '佳里奇美醫院胸腔內科 呼吸治療組'
const icons = {
  arrow: 'M3 12h18m-7-7 7 7-7 7', up: 'M12 21V3m-8 8 8-8 8 8',
  external: 'M5 19 19 5M6 5h13v13', down: 'm6 9 6 6 6-6',
  prev: 'm15 6-6 6 6 6', next: 'm9 6 6 6-6 6',
  book: 'M12 6Q8 3 2 4.5v15Q8 18 12 21q4-3 10-1.5v-15Q16 3 12 6v15',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5.5 5.5',
  menu: 'M3 5h18M3 12h18M3 19h18', close:'m5 5 14 14M5 19 19 5',
  printer: 'M6 9V3h12v6m-12 8H2V9h20v8h-4m-12-3h12v7H6zM18 12h.3',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  tel: 'M6 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3.5l-5-2-2.5 2.5a17 17 0 0 1-6.5-6.5L9.5 8 7.5 3Z'
}
const icon = id => `<svg aria-hidden="true" class="ico ${id}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`
const mark = '<img src="assets/mark.svg" alt="" width="54" height="60">'
const current = (test) => test?' aria-current="page"':''
const navlink = (id, active) => `<a href="${id}.html"${current(id===active)}>${byId[id].title}${id===active?icon('arrow'):''}</a>`
function header(active) {
  const nav = groups.map(({title,ids:sectionIds}) => {
    // Only the top menu combines the two sections. Article links stay within each section.
    const ids = sectionIds[0] === 'teaching' ? [...sectionIds, ...internship.ids] : sectionIds
    const cls = ids.includes(active)?' class="active"':''
    if(['team','news'].includes(ids[0])) return `<a${cls} href="${ids[0]}.html"${current(ids[0]===active)}>${title}</a>`
    return `<details${cls}><summary>${title}${icon('down')}</summary><div class="dropdown">${ids.map(id=>navlink(id,active)).join('')}</div></details>`
  }).join('\n')
  return `<a href="#main" class="skip">跳到主要內容</a>
    <header id="top">
      <div class="shell topbar">
        <a class="brand" href="index.html" aria-label="佳里奇美醫院呼吸治療組首頁">
          ${mark}<span>佳里奇美醫院<small lang="en">CHI MEI HOSPITAL, CHIALI</small></span><b>呼吸治療組</b>
        </a>
        <nav id="navigation" aria-label="主要選單">
          ${nav}
          <a class="mobile-only" href="students.html">實習生專區</a>
          <a class="mobile-only" href="honors.html">優良事蹟</a>
          <a class="mobile-only" href="https://www.chimei.org.tw/" target="_blank" rel="noopener noreferrer">奇美首頁 ${icon('external')}</a>
        </nav>
        <div class="tools">
          <button type="button" class="search-open js" aria-label="站內搜尋" aria-haspopup="dialog">${icon('search')}</button>
          <a class="hospital-link" href="https://www.chimei.org.tw/" target="_blank" rel="noopener noreferrer" title="奇美醫療體系首頁（另開視窗）">奇美首頁 ${icon('external')}</a>
          <button class="toggle js" aria-controls="navigation" aria-expanded="false" aria-label="開啟選單">${icon('menu')}${icon('close')}</button>
        </div>
      </div>
    </header>
    <dialog id="search" aria-labelledby="search-title">
      <div class="search-top"><h2 id="search-title">站內搜尋</h2><button aria-label="關閉搜尋" class="search-close">${icon('close')}</button></div>
      <label class="field">${icon('search')}<input type="search" maxlength="80" placeholder="搜尋肺阻塞、呼吸器、實習等主題" aria-label="搜尋關鍵字" autocomplete="off" autofocus></label>
      <p role="status"></p><div class="results"></div>
    </dialog>`
}
function footer(preview) {
  return `<footer>
      <div class="shell contact">
        <a href="index.html">${mark}佳里奇美醫院　呼吸治療組</a>
        <span>${icon('pin')}臺南市佳里區佳興里佳里興 606 號</span>
        <a href="tel:+88667263333">${icon('tel')}(06) 726-3333 轉分機 37380</a>
        <a class="back" href="#top">${icon('up')}回到頁面頂端</a>
      </div>
      ${preview?'<div class="preview">本網站為設計預覽版。最新就醫資訊請見 <a href="https://www.chimei.org.tw/">奇美醫療體系網站</a></div>':''}
    </footer>`
}
const slides = [
  ['lungs','呼吸治療組','Section of Respiratory Therapy','從重症照護到返家準備，陪您安心呼吸。','認識本組','about','衛教園地','education'],
  ['copd','認識肺阻塞','Understanding COPD','咳嗽、有痰、容易喘，何時該就醫？','認識症狀','copd','觀看影片','videos'],
  ['learn','臨床教學','Clinical Education','從床邊觀察到交班，學習評估呼吸變化。','教學特色','teaching','實習須知','students']
]
const shortcuts = [
  ['hospital','單位介紹','about'],['team','醫療團隊','team'],['trophy','優良事蹟','honors'],
  ['book','教學研究','teaching'],['shield','醫療品質','quality'],['graduation','實習生專區','students']
]
const services = [
  ['急重症呼吸照護','在急診與加護病房評估呼吸狀況，提供氧氣治療與呼吸器支持。','services.html#acute'],
  ['慢性呼吸照護','了解慢性呼吸照護病房的轉入流程、應備文件與探病規定。','ward.html'],
  ['肺阻塞照護與衛教','認識常見症狀與肺功能檢查，為看診做好準備。','copd.html']
]
function home() {
  return `<main id="main">
    <h1 class="visually-hidden">${title}</h1>
    <section class="hero" aria-label="精選主題" aria-roledescription="輪播">
      <div aria-live="polite" class="stage">
        ${slides.map(([art,caption,en,desc,cta,target,secondary,secondTarget],i)=>`<div class="slide" ${i?'hidden':''}>
          <img class="art" alt="" src="assets/${art}.webp" ${i?'fetchpriority="low"':'fetchpriority="high"'}>
          <div class="hero-copy">
            <h2>${caption}</h2>
            <div class="subtitle" lang="en">${en}</div>
            <p>${desc}</p>
            <div class="actions"><a class="pill primary" href="${target}.html">${cta} ${icon('arrow')}</a>
              <a class="pill" href="${secondTarget}.html">${icon('book')} ${secondary}</a></div>
          </div>
        </div>`).join('')}
      </div>
      <div class="pager js">
        <button aria-label="上一張" data-step="-1">${icon('prev')}</button>
        <span class="slide-number">01</span>
        <div class="tracks">${slides.map(([,name],i)=>`<button aria-label="顯示第 ${i+1} 張，${name}" data-to="${i}" aria-pressed="${i===0}"></button>`).join('')}</div>
        <span>03</span><button aria-label="下一張" data-step="1">${icon('next')}</button>
      </div>
    </section>
    <nav aria-label="快速連結" class="shortcuts shell">${shortcuts.map(([pic,label,id])=>`<a href="${id}.html">${pictogram(pic)}<span>${label}</span></a>`).join('')}</nav>
    <section class="shell services">
      <div class="section-top"><h2>服務項目 <small lang="en">Our Services</small></h2>
        <a class="more" href="services.html">查看全部服務 ${icon('arrow')}</a></div>
      <div class="service-body">
        <img src="assets/ventilator.webp" alt="呼吸器與呼吸管路示意圖" width="1536" height="1024" loading="lazy">
        <div>${services.map(([name,text,to],i)=>`<a href="${to}"><span aria-hidden="true">0${i+1}</span><div><h3>${name}</h3><p>${text}</p></div>${icon('external')}</a>`).join('')}</div>
      </div>
    </section>
    <section class="health">
      <div class="shell">
        <div><h2>衛教園地 <small lang="en">Health Education</small></h2><p>了解日常照護，準備與醫師討論的問題。</p>
          <a class="more" href="education.html">查看所有衛教主題 ${icon('arrow')}</a></div>
        <div class="guides">
          <a href="videos.html">${pictogram('video')}肺阻塞衛教影片${icon('arrow')}</a>
          <a href="decision.html">${pictogram('consult')}繼續插管或氣切？${icon('arrow')}</a>
        </div>
      </div>
    </section>
  </main>`
}

function article({id,title,body}) {
  const { ids, en, title:section } = groupOf(id)
  const i = ids.indexOf(id)
  const prev = ids[i-1], next=ids[i+1]
  const related = ids.length>1? ids:['news','team','services','education']
  return `<main id="main">
    <div class="banner">
      <div class="shell">
        <nav aria-label="導覽路徑"><a href="index.html">首頁</a> <span>/</span> <a href="${ids[0]}.html">${section}</a>${title!==section?` <span>/</span> ${title}`:''}</nav>
        <div>${section} <small lang="en">${en}</small></div>
      </div>
    </div>
    <div class="shell inside">
      <aside><nav aria-label="相關頁面">${related.map(key=>navlink(key,id)).join('')}</nav></aside>
      <article class="page-${id}">
        <div class="article-top"><h1>${title}</h1><button type="button" class="print js">${icon('printer')}列印本頁</button></div>
        <div class="prose">${body}</div>
        <nav class="siblings" aria-label="文章導覽">
          ${prev?`<a href="${prev}.html">${icon('arrow')}<span>上一篇</span>${byId[prev].title}</a>`:`<a href="index.html">${icon('arrow')}回到首頁</a>`}
          ${next?`<a href="${next}.html"><span>下一篇</span>${byId[next].title}${icon('arrow')}</a>`:''}
        </nav>
      </article>
    </div>
  </main>`
}

export function html(page, preview) {
  const mainTitle = (page ? page.title + '｜' : '') + title + (preview?'｜設計預覽':'')
  const description = summaries[page?.id ?? 'index']
  return `<!doctype html>
<html lang="zh-Hant-TW" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description.replaceAll('"','&quot;')}">
  <meta name="theme-color" content="#007f76">
  ${preview?'<meta name="robots" content="noindex, nofollow">':''}
  <title>${mainTitle}</title>
  <link rel="icon" href="assets/chimei.png">
  <link rel="stylesheet" href="assets/style.css">
  <script defer src="assets/search-index.js"></script>
  <script defer src="assets/site.js"></script>
</head>
<body>
  ${header(page?.id)}
  ${page ? article(page) : home()}
  ${footer(preview)}
</body>
</html>`
}
function plain(str) { return str.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').replace(/ +([，。？、）])/g,'$1').trim() }
export const index = pages.map(({id,title,body}) => ({id, title, section:sectionOf(id), summary:summaries[id], text:plain(body)}))
export {pages}
