import './_.styl'
import { $add, $div, $rm } from '@webc.site/web'
import Timeline from '../_.js'

// Demo mounting year-grouped frosted cards with active switching and mobile Side drawer
export default (dom) => {
  const wrap = $div('TimelineDemo'),
    [, , un_tl] = Timeline(
      wrap,
      '博客',
      [
        [
          '2026',
          [
            [
              'WebC SSG 与零正则 Markdown 引擎发布',
              '12-06',
              '#release',
              true,
              '2026-12-06'
            ],
            [
              '液态玻璃与跨端 CSS 降级策略设计',
              '12-02',
              '#glass',
              false,
              '2026-12-02'
            ],
            [
              'WebC 框架架构与双端原语规范',
              '11-25',
              '#arch',
              false,
              '2026-11-25'
            ]
          ]
        ]
      ],
      dom,
      () => {}
    )

  $add(dom, wrap)
  return () => {
    un_tl()
    $rm(dom, wrap)
  }
}
