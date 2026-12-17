const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const root = document.documentElement
const appearance = $('.appearance')
const menu = $('.menu')
const nav = $('#navigation')

appearance.hidden = false
appearance.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
appearance.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark'
  root.dataset.theme = dark ? 'dark' : 'light'
  appearance.setAttribute('aria-pressed', String(dark))
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
})

menu.hidden = false
function openMenu(open) {
  nav.classList.toggle('expanded', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => openMenu(!nav.classList.contains('expanded')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) openMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('expanded')) {
    openMenu(false)
    menu.focus()
  }
})
const navLinks = all('nav a')
const sections = navLinks.map(link => $(link.hash))
function indicateSection() {
  const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 3
  let active = 0
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= 140 || bottom) active = i
  })
  navLinks.forEach((link, i) => {
    if (active === i) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}

const filters = all('[data-filter]')
const articles = all('.papers > li')
const viewAll = $('#view-all')
$('.filters').hidden = false
function showPapers(group) {
  const shown = articles.filter(paper => group === 'all' || paper.dataset.group === group)
  articles.forEach(paper => { paper.hidden = !shown.includes(paper) })
  filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === group)))
  viewAll.hidden = group === 'all'
  $('#equal-note').hidden = !shown.some(paper => paper.querySelector('sup'))
  $('#result-count').textContent = shown.length + ' papers shown'
  indicateSection()
}
filters.forEach(btn => btn.addEventListener('click', () => showPapers(btn.dataset.filter)))
viewAll.addEventListener('click', () => {
  const firstNew = articles.find(paper => paper.hidden)
  showPapers('all')
  if (firstNew === articles[0]) {
    $('#publications').scrollIntoView()
    $('.filters [data-filter=all]').focus({preventScroll: true})
  } else {
    firstNew?.querySelector('h3 a').focus({preventScroll: true})
  }
})
showPapers('selected')
window.addEventListener('scroll', indicateSection, {passive: true})
window.addEventListener('resize', indicateSection)

const dialog = $('dialog')
const code = $('dialog code')
const feedback = $('dialog [role=status]')
for (const button of all('.bib')) {
  button.hidden = false
  button.addEventListener('click', () => {
    code.textContent = button.closest('li').querySelector('template').content.textContent.trim()
    feedback.textContent = ''
    dialog.showModal()
  })
}
$('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close()
})
$('.copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.textContent)
    feedback.textContent = 'Copied'
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(code)
    feedback.textContent = 'Citation selected. Press ⌘C or Ctrl+C to copy.'
  }
})
