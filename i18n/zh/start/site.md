# 站点配置与文档组织

站点结构、多语言策略、路由与导航统一由 `site/site.nt` 声明。以下配置取自真实展示站：

```nt
url: https://webc.site
name: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh

s3:
  prefix: https://0.webc.pub/

style:
  - @webc.site/site/style/base.styl
  - style/home.styl

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/

favicon:
  theme: #db191f

nav:
  index:
    i18n: home
    src: doc/{lang}/index.md
    view: home
  doc/{path}:
    i18n: nav_doc
    src: ../i18n/{lang}/{path}.md
    href: doc
    rss: true
  ui:
    view: uiLs
  blog:
    view: blog
  about:
    src: doc/{lang}/about.md

route:
  ui/{name}:
    src: ../ui/{name}/i18n/{lang}/README.md
    view: ui
    back:
      out: ui
      i18n: back_home
      mode: all
  blog/{path}:
    src: doc/{lang}/blog/{path}.md
    view: blog
    rss: blog
    back:
      out: blog
      i18n: back_blog
      mode: mob
```

## 核心配置项

- `url`：站点规范根地址，用于生成 `canonical`、`llms.txt` 与 `sitemap.xml` 中的绝对链接
- `name`：站点标题，用于页头与元数据
- `from`：源语言代码，扫描页面、检查词条与执行自动翻译时均以此为基准
- `lang.default`：访客语言未匹配时的默认语言，默认 `en`；`lang.order` 控制语言切换菜单的排列顺序
- `style`：按顺序加载的站点样式文件；`css` 声明外部字体或样式表地址
- `md`：`href_base`、`dir_base`、`img_base` 用于将文档中的相对仓库链接重写为线上可访问地址
- `favicon.theme`：浏览器主题色与图标配色
- `ext`：可选，覆盖 `webc add` 的软链输出目录，默认为 `ext/webc`

## 文档树路由与分组

文档路由在 `nav` 中声明为 `doc/{path}`，配合 `src: ../i18n/{lang}/{path}.md` 与 `href: doc`。

- 目录中的 `README.md` 会自动归一化为 `/<lang>/doc`，作为文档区入口首页
- 文档根目录必须放置 `index.nt` 显式声明侧栏顺序与分组结构，缺失或为空时构建直接报错
- 嵌套分组通过缩进映射声明，每个分组目录下放置 `name.md` 作为分组显示名

`index.nt` 示例：

```nt
README:
start:
  - init
  - site
  - add
guide:
  - dev
  - styl
  - demo
  - i18n
ship:
  - pack
  - deploy
  - skill
```

分组名直接写成 `start:`，子页面缩进两格。写成 `- start:` 会被当作普通列表文本，下一行再缩进就会报错。`bun dev` 会输出文件路径、行号和出错位置，遇到缩进错误时也要检查上一行。

分组标签文件 `name.md` 只需包含一行一级标题，不写正文内容：

```markdown
# 快速上手
```

构建器会把仅含单行一级标题的 `name.md` 识别为分组标签，不生成独立页面路由，也不计入缺失译文报错列表；若某个语言缺少对应 `name.md`，自动回退到源语言标题。

屏幕宽度不超过 760 像素时，正文排在最前。点顶栏的列表图标，全屏查看分组和当前文章。长目录可以滚动，也可以拖动侧边滑块。点右上角关闭按钮或按 Esc，回到原来的阅读位置。

## 博客与组件展示路由

- 博客：`nav` 配置 `blog` 列表页，`route` 配置 `blog/{path}` 详情页，可通过 `rss: blog` 输出订阅源与 `back` 声明返回按钮行为
- 组件展示：`nav` 配置 `ui`（`view: uiLs`），`route` 配置 `ui/{name}`（`view: ui`），自动从 `ui/<name>/i18n/<lang>/README.md` 与 `site/compGroup.js` 生成列表与详情页

`back.mode` 决定返回按钮何时替换左侧站点菜单。组件详情用 `all`，博客文章用 `mob`，只在宽度不超过 860 像素时显示返回。右侧的搜索、语言切换和外链照常可用。

文档和博客的篇末箭头按侧栏顺序翻篇。文档可以跨分组，博客可以跨年份。箭头只指向当前语言下可用的已发布文章。首篇和末篇只显示一个方向，单篇不显示箭头。用键盘翻篇后，焦点移到新文章的标题，按 Tab 可以继续浏览正文中的链接。

完整的配置字段与构建接口见[站点构建接口](../../../pkg/site/i18n/zh/README.md)。

## 定制导航右侧

站点入口把常用工具挂在 `NAV_MENU` 上。页面可以在工具旁追加按钮，也可以临时替换整组工具。

```js
import { NAV_MENU, setNavRight } from '@webc.site/site/runtime/navRight.js'

const restore = setNavRight(NAV_MENU, button)
```

只显示自定义按钮用 `setNavRight(button)`，清空右侧用 `setNavRight()`。卸载视图时调用返回的 `restore()`，默认菜单会保留原有节点和事件。若新视图已接管右侧，旧视图的清理函数不会覆盖它。

## 按需覆写内置模板与视图

需要调整内置布局、视图或基础样式时，用 `webc eject` 将目标文件复制到本地 `site/` 目录进行定制：

```sh
# 列出全部可覆写目标
webc eject --list

# 覆写指定模板、视图或基础样式
webc eject pug/_.pug view/blog.js style/base.styl
```

- 命令会自动把被覆写视图中的 `@webc.site/` 导入改写为本地相对路径，开箱即用
- 覆写 `style/base.styl` 时会补齐本地缺少的订阅、目录和翻页图标
- 已有同名本地文件默认跳过，传入 `--force` 才执行覆盖
- 仅覆写需要修改的文件，其余模板与视图继续随工具包升级
