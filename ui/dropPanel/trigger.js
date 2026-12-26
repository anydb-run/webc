import { $attr, $on } from '../dom/_.js'

let seq = 0

export const panelLink = (trigger, menu, role) => {
    menu.id = 'DropPanel' + ++seq
    $attr(trigger, 'aria-controls', menu.id)
    $attr(trigger, 'aria-haspopup', role)
    $attr(menu, 'role', role)
  },
  onTrigger = (trigger, panel, open) =>
    $on(trigger, 'tap', () => (panel.isOpen() ? panel.close() : open()))
