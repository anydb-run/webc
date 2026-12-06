import './_.styl'
import { $div, $add, $rm } from '@webc.site/web'
import Menu from '../_.js'

// Demo displaying frosted sidebar Menu with level indentation and active switch
export default (dom) => {
  const wrap = $div('MenuDemo'),
    [, , un_menu] = Menu(
      wrap,
      '文档',
      [
        ['演示编写与调试指南', '#demo', false],
        ['组件开发流程', '#dev', true],
        ['目录与分层架构', '#arch', false, 3],
        ['编译期多语言与文档规范', '#i18n', false],
        ['Lynx 跨端调试与桌面构建指南', '#lynx', false],
        ['样式与无缝设计规范', '#styl', false]
      ],
      () => {}
    )

  $add(dom, wrap)
  return () => {
    un_menu()
    $rm(dom, wrap)
  }
}
