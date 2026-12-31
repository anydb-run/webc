# 创建与开发站点

安装 [Bun](https://bun.sh/) 后，全局安装命令行工具：

```sh
bun i -g @webc.site/cli
```

## 工作区布局

推荐在同一个工作区目录里管理所有站点，`webc` 与 `skill` 作为共享仓库放在同级目录，多个站点通过相对路径软链复用：

```text
workspace/
  webc/       # https://atomgit.com/anydb/webc.git
  skill/      # https://atomgit.com/anydb/webc.skill.git
  my-site/    # 站点仓库
    ext/webc/ # 指向 ../../../webc/ui/<Comp>
    skill/    # 指向 ../../skill/<lang>/*.md
```

## 初始化新站点

进入工作区目录后直接运行 `webc init <站点名>`：

```sh
mkdir workspace && cd workspace
webc init my-site --url https://demo.example --pages home,doc,blog,about
cd my-site
bun i
bun dev
```

执行 `webc init` 时的自动流程：

- 当前目录缺少 `webc/` 或 `skill/` 时，会通过 HTTPS 并发浅克隆这两个仓库到当前目录
- 当前目录已有 `webc/` 或 `skill/` 时，会并发执行 `git pull --ff-only` 更新（存在未提交改动时自动跳过）
- 在当前目录创建 `my-site/` 站点骨架，并自动把初始依赖组件软链至 `ext/webc/`、把共享规范软链至 `skill/`（语言按 `lang -> en -> zh` 回退）
- 遇到网络异常或离线环境时只打印告警，不阻断项目骨架生成
- 如果误在已包含 `webc/` 或 `skill/` 的工作区根目录直接运行 `webc init`（未传子目录名），命令会提示指定站点子目录并退出

团队成员拉取已有站点仓库后，在站点目录执行 `bun i`（会触发 `webc hook install`），同样会并发克隆或更新父目录的 `../webc` 与 `../skill`，并补齐 `ext/webc/` 与 `skill/` 软链。

常用参数：

- `--name`：站点名称，写入 `site/site.nt`
- `--url`：线上根地址，默认 `https://example.com`，用于生成规范链接与站点地图
- `--theme`：主题色，默认 `#163fb5`
- `--pages`：按逗号分隔启用的内置页面，支持 `home`、`doc`、`blog`、`about`、`ui`；需要组件列表与详情页时加入 `ui`
- `--local <path>`：关联本地 `webc` 仓库路径（跳过克隆 `webc`），便于联调工具包
- `--webc-repo <url>`：自定义 `webc` 仓库地址，默认 `https://atomgit.com/anydb/webc.git`
- `--skill-repo <url>`：自定义 `skill` 仓库地址，默认 `https://atomgit.com/anydb/webc.skill.git`
- `--no-pull`：已有 `webc/` 或 `skill/` 时跳过 `git pull`，直接离线复用
- `--no-sync`：跳过同步 `webc/` 与 `skill/` 以及自动建立软链
- `--force`：覆盖目标目录中已存在的同名文件

## 默认公共文件

`webc init` 会补齐 `public/` 下的文件。再次初始化时保留已有文件，传入 `--force` 才会覆盖。

- `robots.txt` 默认允许抓取，并根据 `site/site.nt` 的 `url` 写入站点地图地址。更换域名时请同步修改这个地址。
- 站点图标、主屏幕图标和 `site.webmanifest` 根据 `site/logo.svg` 和站点配置生成。换图标只需改源图，开发服务器和构建都会重新生成产物。
- `S.js` 是随站点保存的独立副本。在线构建时，页面会注册 `/S.js`。可在站点内修改缓存策略。

### 离线回退

默认脚本接管本站及第三方的 HTTP 和 HTTPS GET 请求，跳过携带跨域凭据的请求。跨域 `no-cors` 响应无法读取状态码，单独保存，只在网络请求失败时回退，不与 CORS 请求共用。

脚本会为接管的请求保存最近一次成功响应。有效期内直接复用。没有有效期、已过期或响应标有 `no-cache`、`no-store`、`private` 时，优先请求网络。

网络异常或服务器返回 5xx 时，依次等待 100、200、400 毫秒重试。仍然失败就使用匹配的旧副本。浏览器已报告离线时跳过重试。取消请求或收到 4xx 时不会回退。最终失败时，控制台输出请求地址和可用的状态码或异常类型。地址省略查询参数与片段。

脚本跳过 `/B.js`、带 `Authorization` 或 `Range` 的请求，以及请求端指定 `no-store` 的访问。依靠 Cookie 识别用户的私有接口如需禁止本地留存，请使用 `fetch(url, { cache: 'no-store' })` 或在 `S.js` 中排除该路径。只设置响应头无法阻止离线留存。

## 目录职责

初始化完成后，项目目录按职责划分为：

- `site/`：站点配置 `site.nt`、入口脚本 `entry/app.js`、样式、文档内容 `doc/`、词条 `i18n/` 以及按需覆写的 `pug/` 与 `view/`
- `site/.gen/`：由 `webc gen` 自动生成的胶水模块（`context.js`、`viewLoad.js`），请勿手动修改
- `ui/`：站点私有组件与三维资产
- `ext/webc/`：指向 `../webc/ui/<Comp>` 的相对路径软链（目录可通过 `site.nt` 的 `ext:` 覆盖）
- `skill/`：指向 `../skill/<lang>/*.md` 的相对路径软链，供人工智能协作参考

## 本地开发与验证

- `bun dev`：启动整站开发服务器，浏览器统一访问 `http://127.0.0.1:3000`
- `bun dev <Comp>`：隔离调试单个组件，自动挂载语言切换器并支持热更新
- `bun run gen`：根据 `site/site.nt` 与源语言词条重新生成 `site/.gen/`
- `bun run check`：运行样式单位、依赖边界、软链状态与 Knip 静态检查
- `bun run build`：构建静态站点产物到 `dist/site/page/`
- `bun run preview`：构建后启动本地预览服务

## 创建私有组件

使用 `webc new` 在 `ui/` 下生成模块脚手架，首字母大小写决定类型：

- `webc new Alert`：大驼峰命名，生成可视化组件入口 `_.js`、样式 `_.styl`、多语言词条 `i18n/<from>/_.nt`、说明文档 `i18n/<from>/README.md` 与独立演示 `demo/`
- `webc new motionCurve`：小驼峰命名，生成纯脚本工具入口 `_.js` 与 `i18n/<from>/README.md`
- `--cat <name>`：指定写入 `site/compGroup.js` 的分组名，默认分别归入 `cat_ui` 与 `cat_js`
- `--from <lang>`：指定源语言，默认沿用站点 `from`，未配置时使用 `zh`
- `--ui-dir <dir>`：指定组件根目录，默认 `ui`

新建组件默认作为草稿参与开发调试，定稿后移除文档头部的 `publish: false` 即可进入正式发布构建。详见[组件开发流程](../guide/dev.md)。
