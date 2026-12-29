const menu = document.querySelector('.menu')
if (menu) {
  menu.hidden = false
  const nav = document.getElementById('nav')
  const setMenu = open => {
    nav.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
  }

  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false)
  })
  document.addEventListener('focusin', event => {
    if (!event.target.closest('header')) setMenu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false))

  const links = [...nav.querySelectorAll('a[href^="#"]')]
  const sections = [...document.querySelectorAll('main > section[id]')]
  const highlight = () => {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    const current = bottom ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= Math.max(105, innerHeight * .3)).pop()
    for (const link of links) {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }
  highlight()
  window.addEventListener('scroll', highlight, {passive: true})
  window.addEventListener('resize', highlight)

  const filters = document.querySelector('.filters')
  filters.hidden = false
  filters.addEventListener('click', event => {
    const filter = event.target.closest('button')
    if (!filter) return
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button === filter))
    for (const project of document.querySelectorAll('.project')) {
      project.hidden = filter.dataset.filter !== 'todos' && filter.dataset.filter !== project.dataset.kind
    }
  })
}

let timer
async function copyText(text, feedback) {
  try {
    await navigator.clipboard.writeText(text)
    const toast = document.querySelector('.toast')
    toast.textContent = feedback
    clearTimeout(timer)
    timer = setTimeout(() => { toast.textContent = '' }, 2400)
  } catch {
    window.prompt('Copie o texto abaixo', text)
  }
}

const copy = document.querySelector('[data-copy]')
if (copy) {
  copy.hidden = false
  copy.addEventListener('click', () => copyText(copy.dataset.copy, 'E-mail copiado!'))
}

const share = document.getElementById('share')
if (share) {
  share.hidden = false
  share.addEventListener('click', async () => {
    const url = location.origin + location.pathname
    if (navigator.share) {
      try {
        await navigator.share({title: document.title, url})
        return
      } catch (error) {
        if (error.name === 'AbortError') return
      }
    }
    await copyText(url, 'Link copiado!')
  })
}

const theme = document.querySelector('.theme')
const root = document.documentElement
theme.hidden = false
theme.setAttribute('aria-pressed', String(root.hasAttribute('data-dark')))
theme.addEventListener('click', () => {
  const dark = root.toggleAttribute('data-dark')
  theme.setAttribute('aria-pressed', String(dark))
  try { localStorage.setItem('tema', dark ? 'escuro' : 'claro') } catch {}
})

const computer = document.querySelector('.computer')
const monitor = computer.querySelector('img')
const source = monitor.getAttribute('src')
const screens = ['', '#coracao', '#codigo']
let index = 0
computer.disabled = false
computer.addEventListener('click', () => {
  index = (index + 1) % screens.length
  monitor.src = source + screens[index]
})

const motion = matchMedia('(prefers-reduced-motion: reduce)')
function pop(items) {
  if (motion.matches) return
  items.forEach((item, i) => item.animate([
    {opacity: .3, transform:'translateY(10px)'}, {opacity: 1,transform:'none'}
  ], {duration:340,delay:i*45,fill:'backwards'}))
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e=>e.isIntersecting).map(e=>e.target)
    visible.forEach(el=>observer.unobserve(el))
    pop(visible)
  })
  document.querySelectorAll('.project,.course,.stack li,.bio-link,details').forEach(el=>observer.observe(el))
}
document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{
  if(el.open) pop([el.querySelector('p')])
}))
const topics = document.querySelector('.bio .filters')
if (topics) {
  topics.hidden=false
  topics.onclick=e=>{
    const button=e.target.closest('button')
    if (!button) return
    for(const b of topics.children) b.setAttribute('aria-pressed',String(b===button))
    document.querySelectorAll('.course').forEach(el=>{
      el.hidden=button.dataset.topic!=='todos' && button.dataset.topic!==el.dataset.topic
    })
    pop(document.querySelectorAll('.course:not([hidden])'))
  }
}
if (menu) {
  const bar=document.querySelector('.progress')
  const up=document.querySelector('.top')
  function track(){
    bar.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'
    up.hidden=scrollY<innerHeight
  }
  addEventListener('scroll',track,{passive:true})
  addEventListener('resize',track)
  track()
  const today=new Date()
  const months=(today.getFullYear()-2025)*12+today.getMonth()-4-(today.getDate()<13?1:0)
  const years=Math.floor(months/12)
  const rest=months%12
  const span=document.createElement('small')
  span.textContent=[years?years+(years===1?' ano':' anos'):'',rest?rest+(rest===1?' mês':' meses'):''].filter(Boolean).join(' e ')
  if(months>0) document.querySelector('.current summary span').append(span)
  document.querySelectorAll('progress').forEach(el=>{
    const finish=Number(el.dataset.end)
    el.value=(today.getFullYear()-2024)+today.getMonth()/12
    el.hidden=false
    el.title='Período previsto de 2024 a '+finish
  })
  const launch=document.querySelector('.launch')
  const dialog=document.querySelector('dialog')
  const cmd=document.querySelector('#cmd')
  const output=dialog.querySelector('output')
  const commands={projetos:'#projetos',experiência:'#experiencia',tecnologias:'#tecnologias',sobre:'#sobre',contato:'#contato',cursos:'bio/',currículo:'assets/Felipe-Campos.pdf'}
  const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  function run(value){
    const key=Object.keys(commands).find(k=>normalize(k)===normalize(value))
    if(!key){output.textContent='Escolha um dos comandos acima.'; cmd.select();return}
    dialog.close()
    location.href=commands[key]
    if(commands[key].startsWith('#')){
      const section=document.querySelector(commands[key])
      section.tabIndex=-1
      section.focus({preventScroll:true})
    }
  }
  Object.keys(commands).forEach(key=>{
    const b=document.createElement('button')
    b.textContent=key
    b.onclick=()=>run(key)
    dialog.querySelector('.commands').append(b)
  })
  document.querySelector('#shell').onsubmit=e=>{e.preventDefault();run(cmd.value)}
  launch.hidden=false
  launch.onclick=()=>{cmd.value='';output.textContent='';dialog.showModal();cmd.focus()}
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault()
      if(dialog.open) dialog.close()
      else launch.click()
    }
  })
}
