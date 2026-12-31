import { setter } from '@webc.site/ui/rx/_.js'

const right = document.getElementById('NavR'),
  apply = setter((node_li = [NAV_MENU]) => right.replaceChildren(...node_li))

// Keep the original controls and their listeners alive across view changes.
export const NAV_MENU = document.getElementById('NavTools'),
  setNavRight = (...node_li) => apply(node_li)
