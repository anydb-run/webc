import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// 同一份 Pug 模板同时生成服务端 HTML 和浏览器增量更新模块
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['组件', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
