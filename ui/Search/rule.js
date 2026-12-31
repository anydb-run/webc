import './rule.styl'
import { $add, $attr, $btn, $clear, $div, $on, $span, $txt } from '../dom/_.js'

export default (root, rulesOf, tryQuery) => {
  const panel = $div('SearchRules'),
    render = (lang) => {
      const [title, rule_li] = rulesOf(lang),
        head = $div('RuleTitle')
      $clear(panel)
      $txt(head, title)
      $add(panel, head)
      for (const [example, label, detail] of rule_li) {
        const btn = $btn('SearchRule'),
          copy = $span('RuleCopy'),
          name = $span('RuleName'),
          desc = $span('RuleDesc'),
          sample = $span('RuleExample')
        $txt(name, label)
        $txt(desc, detail)
        $txt(sample, example)
        $attr(sample, 'dir', 'auto')
        $add(copy, name, desc)
        $add(btn, copy, sample)
        btn.dataset.query = example
        $add(panel, btn)
      }
    },
    un = $on(panel, 'tap', (event) => {
      const btn = event.target.closest('.SearchRule')
      if (btn) tryQuery(btn.dataset.query)
    })
  $add(root, panel)
  return [panel, render, un]
}
