(() => {
  'use strict'
  const $ = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const menu = $('#navigation')
  const toggle = $('.toggle')
  const groups = all('#navigation details')
  function closeGroups(except) {
    for (const item of groups) if(item !== except) item.open = false
  }
  function mobileMenu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單')
    menu.classList.toggle('expanded',open)
    if(!open) closeGroups()
  }
  toggle.addEventListener('click', e => {
    const open = !menu.classList.contains('expanded')
    mobileMenu(open)
    if(open && e.detail === 0) menu.querySelector('a').focus()
  })
  groups.forEach(item => item.addEventListener('toggle', () => {
    if(item.open) closeGroups(item)
  }))
  document.addEventListener('click', e => {
    if(!menu.contains(e.target) && !toggle.contains(e.target)) mobileMenu(false)
  })
  document.addEventListener('focusin', e => {
    if(!menu.contains(e.target) && !toggle.contains(e.target)) mobileMenu(false)
    else if(menu.contains(e.target)) closeGroups(e.target.closest('details'))
  })
  document.addEventListener('keydown', e => {
    if(e.key!=='Escape' || e.isComposing) return
    if(modal.open) {
      e.preventDefault()
      modal.close()
      return
    }
    const current = groups.find(item => item.open)
    if(current) {
      current.open = false
      current.querySelector('summary').focus()
    } else if(menu.classList.contains('expanded')) {
      mobileMenu(false)
      toggle.focus()
    }
  })
  window.matchMedia('(max-width: 1100px)').addEventListener('change', () => mobileMenu(false))
  window.addEventListener('pageshow', () => mobileMenu(false))
  // The carousel changes only on request. Leave users time to read each slide.
  const slides = all('.slide')
  if(slides.length) {
    let current=0
    const indicators=all('[data-to]')
    const showSlide = index => {
      current = (index+slides.length)%slides.length
      slides.forEach((slide,i) => {
        slide.hidden = current!==i
        indicators[i].setAttribute('aria-pressed',String(current===i))
      })
      $('.slide-number').textContent = String(current+1).padStart(2,'0')
    }
    all('[data-step]').forEach(b => b.addEventListener('click',()=>showSlide(current+Number(b.dataset.step))))
    indicators.forEach((b,i)=> b.addEventListener('click',()=>showSlide(i)))
    $('.pager').addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
        e.preventDefault()
        showSlide(current+(e.key==='ArrowLeft'?-1:1))
        if(e.target.matches('[data-to]')) indicators[current].focus()
      }
    })
    let start
    $('.stage').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
    $('.stage').addEventListener('touchend', e=>{
      if(!start) return
      const end = e.changedTouches[0]
      const dist = end.clientX-start.clientX
      if(Math.abs(dist)>60 && Math.abs(dist)>2*Math.abs(end.clientY-start.clientY)) showSlide(current+(dist>0?-1:1))
      start=null
    },{passive:true})
  }

  // Queries never leave the browser. Only local, generated paths are linked.
  const modal = $('#search')
  const field = $('#search input')
  const results = $('.results')
  const status = $('#search [role=status]')
  const topics = ['肺阻塞','呼吸器','氣切','實習','門診','教學']
  const normalize = s => s.normalize('NFKC').toLowerCase().replaceAll('臺','台')
  // 舊版頁名與民眾常用詞，仍能找到相應的文章。
  const aliases = {
    about:'部門介紹 組織簡介', team:'醫療陣容 看診 掛號', role:'呼吸治療師專業定位',
    teaching:'學術教學', education:'衛教主題', decision:'氣切醫病共享決策 氣管切開術',
    ward:'轉病房 轉院 探視', training:'實習學習重點', resources:'實習學習單下載 實習生表單',
    copd:'慢性阻塞性肺疾病 肺阻塞症狀', videos:'國台語衛教影片'
  }
  function render() {
    results.replaceChildren()
    const term = normalize(field.value.trim())
    if(!term) {
      status.textContent = '常用關鍵字'
      topics.forEach(topic => {
        const key = document.createElement('button')
        key.textContent=topic
        key.addEventListener('click',()=>{field.value=topic;render();field.focus()})
        results.append(key)
      })
      return
    }
    const words=term.split(/\s+/)
    const rank = item => {
      if(normalize(item.title).includes(term)) return 3
      if(normalize(aliases[item.id] || '').includes(term)) return 2
      return words.every(word => normalize(item.summary).includes(word)) ? 1 : 0
    }
    const hits = window.RT_INDEX.filter(item => {
      const body = normalize([item.section,item.title,item.summary,item.text,aliases[item.id]].join(' '))
      return words.every(word => body.includes(word))
    }).sort((a,b)=>rank(b)-rank(a))
    status.textContent = hits.length ? `找到 ${hits.length} 篇相關文章` : '找不到相關文章。請縮短關鍵字，或試試「肺阻塞」「呼吸器」「實習」。'
    hits.forEach(hit=>{
      const link=document.createElement('a')
      link.href=hit.id+'.html'
      const label=document.createElement('strong')
      label.textContent=hit.section+' ‧ '+hit.title
      const excerpt=document.createElement('span')
      excerpt.textContent=hit.summary
      link.append(label,excerpt)
      results.append(link)
    })
  }
  $('.search-open').addEventListener('click',()=>{
    mobileMenu(false)
    field.value=''
    render()
    modal.showModal()
    field.focus()
  })
  $('.search-close').addEventListener('click',()=>modal.close())
  modal.addEventListener('click', e=>{
    if(e.target!==modal) return
    const b=modal.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) modal.close()
  })
  field.addEventListener('input',render)
  field.addEventListener('keydown', e=>{
    if(e.key==='Enter' && !e.isComposing) results.querySelector('a')?.click()
  })

  $('.print')?.addEventListener('click',()=>window.print())
  let collapsed=[]
  window.addEventListener('beforeprint',()=>{
    collapsed=all('article details:not([open])')
    collapsed.forEach(el=>el.open=true)
  })
  window.addEventListener('afterprint',()=>collapsed.forEach(el=>el.open=false))
  document.documentElement.classList.remove('no-js')
})()
