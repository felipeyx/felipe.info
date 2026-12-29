const menu = document.querySelector('.menu')
if (menu) {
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
    const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).pop()
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    for (const link of links) {
      if (!bottom && current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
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
