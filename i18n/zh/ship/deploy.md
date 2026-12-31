# 静态站点构建与部署

`webc site` 支持三种构建模式，分别面向常规静态托管、对象存储分离部署与移动端离线 WebView。

```sh
webc site page --preview
webc site s3
webc site app
```

省略模式参数时默认执行 `page`。常用参数包括 `-c` / `--conf`（指定 `site.nt` 路径）与 `--preview`（构建后启动本地预览，地址由 `preview.host` 与 `preview.port` 控制）。

## 用独立发布包上传到对象存储

新站只需要 WebC。用 `webc init` 创建的站点已包含 `dist.js` 和 `@webc.site/s3`。从源码开发时，先在同级的 `webc/` 运行 `bun i`，再用 `webc init my-site --local ./webc` 创建网站。旧站可参考 [发布入口](https://atomgit.com/anydb/webc/blob/main/dist.js)，并将 `/.webc-dist.js` 加到根目录的 `.gitignore`。

先在 `site/site.nt` 配置两个公开地址。主站和资源必须使用不同的 HTTPS 域名，均不带子路径。

```nt
url: https://example.com
s3:
  prefix: https://static.example.com/
```

在站点根目录预演。预演和正式发布共用同一份清单算法。预演只构建并输出域名、对象数和摘要，不读私有发布配置，不连接数据库或上传。

```sh
./dist.js --dry-run
```

准备两个已开通的 S3 兼容桶。在站点根目录新建 `.webc-dist.js`，也可以把这个文件软链接到站点专用的私有配置。不要把它放进 `public/` 或 `site/`。正式发布会先核对配置中的两个域名。

```js
export default {
  host: 'example.com',
  cdn: 'static.example.com',
  page: [
    'https://s3.us-east-1.amazonaws.com/example-pages',
    'us-east-1',
    Bun.env.PAGE_KEY_ID,
    Bun.env.PAGE_SECRET
  ],
  asset: [
    'https://s3.us-east-1.amazonaws.com/example-assets',
    'us-east-1',
    Bun.env.ASSET_KEY_ID,
    Bun.env.ASSET_SECRET
  ]
}
```

- `page` 和 `asset` 依次填写含桶名的 S3 接口地址、签名区域、访问密钥 ID 和密钥。接口地址末尾不加斜杠。替换示例桶名，在本机环境或持续部署平台分别注入四个变量。
- 页面桶允许写入页面对象。资源桶允许写入资源和读写 `.dist/` 下的站点快照及中断标记。首次读取不存在的对象须返回 404。若返回 403，核对该账号对桶和对象的权限。
- 域名、证书和回源需预先配置。主站把 `/` 映射到 `index.html`，把 `/zh` 映射到对象 `zh`，保留对象的内容类型。为资源域名开启主站跨域读取，禁用 `/B.js` 的缓存。建议限制外部访问 `.dist/`。
- 同一站点串行发布。发布器先写资源，首次发布先写 `B.js` 再写页面，后续更新最后切换 `B.js`。中断后重新执行会恢复可能被覆盖的页面。独立模式不删除历史对象，也不代管域名或刷新 CDN。

确认域名和预演结果后发布。默认最多并发上传 48 个对象，网络拥塞时可用 `S3_CONCURRENCY=16 ./dist.js` 降低并发。上线后检查根地址、语言首页、深层链接、资源请求和跨域响应头。

```sh
./dist.js
```

## 缺译时的发布行为

`./dist.js` 和 `./dist.js --dry-run` 都经过 `release()`。缺失、正文为空或标为草稿的译文使用已发布的源文，缺失词条使用源语言词条。已翻译的页面和词条保留原值。缺译按路径合并，多个缺失词条只报一次对应语言。

```text
⚠️ doc/start/init missing translations: en, ja
⚠️ site/i18n/_.nt missing translations: all except en, zh
```

源语言由 `from` 指定。`lang.default` 控制访客语言匹配，必须是站点已启用的语言。源文草稿仍排除在外。配置错误、无效词典、缺少首页或语言入口仍会停止发布。直接运行 `webc site` 仍严格检查译文。

## 三种构建模式

- `page`：常规静态站点，输出到 `dist/site/page/`
  - 部署时将 `/<lang>/...` 请求映射到对应 `.html` 文件
  - 站内跳转按需加载 `/_d/` JSON 数据块，并保留 404、RSS、图标与站点地图
  - 仅在启用组件展示且存在可发布组件时输出 `/c/` 组件包
  - 可在 `site.nt` 的 `page.prefix` 修改资源前缀（默认 `/a/`），或通过 `page.cdn_out` 把静态资源分离到独立目录

- `s3`：对象存储全内存构建，不落盘中间目录
  - 通过与 `site.nt` 同目录的 `publish.js` 导出 `s3.publish(assets, pages)` 回调执行上传；两份清单均以对象键为 key、`[Buffer, MIME]` 为 value
  - 资源域名托管带内容哈希的静态文件与 `<hash>.md` 正文，主站域名托管网页、索引与站点地图；资源域名需开启允许主站跨域读取的响应头
  - 首页输出为 `index.html`，其余页面默认无后缀对象键（如 `zh`、`zh/doc/start/init`）。`s3.extensionless` 只控制资源后缀
  - 发布顺序：首次接入先上传哈希资源与 `B.js`，再写普通页面与首页；后续发布在首页切换完成之后再更新 `B.js`
  - 为 `/B.js` 配置 `Cache-Control: no-store`，并跳过 CDN 与 Service Worker 缓存
  - 运行 `webc site s3 --preview` 直接从内存提供服务并跳过上传回调，除根路径外末尾带斜杠的地址会以 301 重定向到无尾斜杠地址

- `app`：面向手机 WebView 的单文件离线包，输出 `dist/site/app/`
  - 仅生成 `index.html` 与 `app.js`，页面数据、演示、词条与依赖全部内嵌
  - 使用 `#/<lang>/...` 哈希路由与系统字体，业务接口由宿主应用提供

## 外部依赖映射 `importmap`

与 `site.nt` 同目录的 `publish.js` 可以声明 `importmap`，让指定包从外部 CDN 加载：

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- 键支持精确模块名，也支持以 `/` 结尾的前缀映射（对应值同样以 `/` 结尾）
- `page` 模式如需复用映射，在导出对象中补充 `page: { importmap }`
- `app` 模式始终打包全部依赖，忽略外部映射

## 大模型与搜索引擎索引

`page` 与 `s3` 两种在线模式都会在站点根目录自动生成：

- `/llms.txt` 与各语言的 `/<lang>/llms.txt`，列出页面标题及对应的 Markdown 原文链接
- `/sitemap.xml` 与各语言 gzip 分片 `/<lang>/sitemap.xml.gz`

`page` 模式下 Markdown 原文形如 `/zh/doc/start/init.md`，`s3` 模式下由 `s3.prefix` 与内容哈希文件名拼接而成。部署时确保这些正文路径可公开访问。

## 发布前检查与提交钩子

直接运行 `webc site` 时，缺译会汇总报错，并保留上次构建目录。日常提交与发布前可运行以下检查。

- `webc check`：执行样式单位检查、循环导入与跨层引用检查、公开组件草稿依赖检查、软链校验以及 Knip 无用代码检查
- `webc hook pre-commit`：依次执行 `bun fmt --staged`、`webc check`、暂存 SVG 的 SVGO 压缩、`codegraph` 索引同步以及可选的自定义脚本 `tool/pre-commit.js`
- 运行 `bun i` 或 `webc hook install` 会自动把仓库 `.githooks` 注册为 Git 钩子目录
