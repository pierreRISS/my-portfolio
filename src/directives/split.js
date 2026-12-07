// v-split : découpe le texte en lettres qui montent une à une à l'entrée dans l'écran.
// Ne touche qu'aux nœuds texte : les <span class="brk"> etc. sont conservés.
import reveal from './reveal.js'

function splitNode(node, counter) {
  for (const child of [...node.childNodes]) {
    if (child.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment()
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); continue }
        const w = document.createElement('span')
        w.className = 'split-word'
        for (const ch of part) {
          const c = document.createElement('span')
          c.className = 'split-char'
          c.style.setProperty('--i', counter.n++)
          c.textContent = ch
          w.append(c)
        }
        frag.append(w)
      }
      child.replaceWith(frag)
    } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
      splitNode(child, counter)
    }
  }
}

export default {
  mounted(el, binding) {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim())
    splitNode(el, { n: 0 })
    for (const s of el.querySelectorAll('.split-word')) s.setAttribute('aria-hidden', 'true')
    if (binding.value) el.style.setProperty('--split-delay', `${binding.value}ms`)
    // même déclenchement que v-reveal, sans le flou sur le bloc entier
    reveal.mounted(el, { value: 0 })
    el.classList.remove('reveal')
  },
  unmounted: reveal.unmounted,
}
