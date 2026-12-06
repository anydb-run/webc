import { $on } from '@webc.site/web'

// Check whether target element accepts direct text or form input
export const isEditable = (el) => {
    const tag = el?.tagName
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(el?.isContentEditable)
    )
  },
  // Bind Enter/Space keyboard activation onto non-native button elements
  onKeyTap = (el, fn) =>
    $on(el, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault?.()
        fn(e)
      }
    })
