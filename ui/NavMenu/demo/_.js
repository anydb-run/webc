import './_.styl'
import { $div, $add, $rm } from '@webc.site/web'
import NavMenu from '../_.js'

// Demo mounting responsive desktop pill nav and mobile drawer trigger
export default (dom) => {
  const wrap = $div('NavMenuDemo'),
    [renderBar, setActive, un_menu] = NavMenu(
      wrap,
      [
        ['首页', '#home', true],
        ['文档', '#doc', false],
        ['组件', '#ui', false],
        ['关于', '#about', false]
      ],
      dom,
      (href) => {
        setActive(href)
      }
    )

  void renderBar
  $add(dom, wrap)

  return () => {
    un_menu()
    $rm(dom, wrap)
  }
}
