import './_.styl'
import DropMenu from '../DropMenu/_.js'
import { $add, $attr, $div, $one, $unRoot } from '../dom/_.js'

// Keep ordering stable within a priority and leave the source list untouched.
export default (dom, item_li, priority, render) => {
  const root = $div('ManageList'),
    un_li = []
  $attr(root, 'role', 'list')
  $add(dom, root)
  for (const item of item_li.toSorted((a, b) => priority(b) - priority(a))) {
    const row = $div('ManageItem'),
      tools = $div('ManageTools'),
      menu = (action_li) => {
        const [init, drop] = DropMenu(
          tools,
          action_li.map(([pick, cls]) => [
            () => pick($one(tools, 'DropTrigger')),
            cls
          ])
        )
        un_li.push(drop)
        return init
      }
    $attr(row, 'role', 'listitem')
    $add(root, row)
    render(item, { row, tools, menu, un_li })
    if (tools.children.length) $add(row, tools)
  }
  return $unRoot(root, un_li)
}
