// v-reveal : fait apparaître l'élément quand il entre dans l'écran.
// v-reveal="120" → délai en ms (pour décaler les éléments d'une liste).
const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-in')
              observer.unobserve(e.target)
            }
          }
        },
        { rootMargin: '0px 0px 15% 0px' },
      )
    : null

export default {
  mounted(el, binding) {
    if (!observer) return
    // Déjà au-dessus de l'écran (rechargement au milieu de la page) : visible tout de suite
    if (el.getBoundingClientRect().bottom < 0) return
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
