import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Search from '../_.js'

const ITEM_MAP = {
  zh: [
    ['Back', '圆形毛玻璃返回按钮'],
    ['Bg', '无缝丝绸柔光画布背景'],
    ['Box', '模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）'],
    ['Btn', '液态玻璃统一按钮体系'],
    ['Card', '无缝磨砂玻璃卡片与列表'],
    ['Code', '浅色代码展示容器与一键复制'],
    ['Copy', '一键复制图标按钮组件'],
    ['Lg', '液态玻璃基础材质与设计令牌'],
    ['Search', '全局命令面板搜索组件'],
    ['Select', '液态玻璃下拉选择器'],
    ['Tab', '标签页切换组件']
  ],
  en: [
    ['Back', 'Circular frosted-glass back button'],
    ['Bg', 'Seamless silk soft-light canvas background'],
    ['Box', 'Modal popup with backdrop and Esc'],
    ['Btn', 'Liquid-glass unified button system'],
    ['Card', 'Seamless glassmorphic card grid'],
    ['Code', 'Light code block with copy button'],
    ['Copy', 'Compact icon copy button'],
    ['Lg', 'Liquid-glass surface and design tokens'],
    ['Search', 'Command palette search modal'],
    ['Select', 'Liquid-glass custom dropdown select'],
    ['Tab', 'Concave seamless tab switcher']
  ]
}

// Standalone demo for Search command palette with live i18n data loader
export default (dom) => {
  const wrap = $div('SearchDemo'),
    bar = $div('Bar'),
    status = $div('Status')

  $txt(status, 'Click search icon or press / or Cmd+K')
  const [, un_search] = Search(
    bar,
    (lang) => ITEM_MAP[lang] ?? ITEM_MAP.en,
    dom,
    ([name]) => $txt(status, 'Picked: ' + name)
  )

  $add(wrap, bar, status)
  $add(dom, wrap)

  return () => un_search()
}
