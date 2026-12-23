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
    const hits = window.RT_INDEX.filter(item => {
      const body = normalize([item.section,item.title,item.text].join(' '))
      return words.every(word => body.includes(word))
    }).sort((a,b)=>Number(normalize(b.title).includes(term))-Number(normalize(a.title).includes(term)))
    status.textContent = hits.length ? `找到 ${hits.length} 筆相關內容` : '找不到相符的內容，請試試其他關鍵字。'
    hits.forEach(hit=>{
      const link=document.createElement('a')
      link.href=hit.id+'.html'
      const label=document.createElement('strong')
      label.textContent=hit.section+' ‧ '+hit.title
      const excerpt=document.createElement('span')
      const start=Math.max(0,normalize(hit.text).indexOf(words[0])-16)
      excerpt.textContent=(start?'…':'')+hit.text.slice(start,start+68)+(hit.text.length>start+68?'…':'')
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
