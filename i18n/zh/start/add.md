# 组件复用与软链管理

`webc add` 通过 Git 与相对路径软链复用公共组件，无需将大量细粒度前端组件写入 `package.json`。

`webc init` 与 `bun i`（触发 `webc hook install`）会自动在父目录并发准备 `../webc` 与 `../skill` 并建立初始软链；日常新增组件引用、巡检或清理未用软链时使用 `webc add`。

## 工作方式

- 默认在当前项目父目录维护共享仓库 `../webc`（首次运行自动克隆，后续自动快进拉取）
- 扫描站点源码、配置的样式以及启用的内置视图，识别所有被引用的组件并解析其传递依赖
- 在 `ext/webc/`（可在 `site.nt` 中用 `ext:` 覆盖）下建立指向 `../webc/ui/<Comp>` 的相对路径软链
- 工作区存在未提交改动时跳过 `git pull`；拉取失败直接报错，离线开发可加 `--no-pull` 复用本地副本

## 常用命令

```sh
# 自动扫描项目引用并同步全部所需组件与传递依赖
bun run add

# 显式软链指定组件
webc add Copy Toast

# 跳过 git pull，复用父目录已有 webc 仓库
webc add --no-pull

# 直接指定本地 ui 目录，跳过克隆与拉取
webc add --from ../webc/ui

# 指定自定义仓库地址
webc add --repo https://github.com/anydb-run/webc.git
```

常用参数：

- `--ext` / `--out`：覆盖目标目录，默认读取 `site.nt` 的 `ext`，未配置时使用 `ext/webc`
- `--site-dir`：指定用于扫描启用内置视图的站点目录，默认 `site`
- `--pull` / `--no-pull`：控制是否执行 `git pull`，默认 `true`

## 多语言运行时依赖

使用 `$i18n` 的组件会通过相对导入依赖 `$i18n/_.js`。

- 执行 `webc add Copy` 等命令时会自动补齐 `$i18n` 及其传递依赖
- 单独安装时使用单引号包裹，防止 shell 把 `$i18n` 当作环境变量展开：

```sh
webc add '$i18n'
```

## 在私有组件中引用公共组件

站点私有组件放在 `ui/<Comp>/`，引用已软链的公共组件时直接使用相对路径导入：

```js
import '../Btn/_.js'
import copy from '../../ext/webc/Copy/_.js'
```

## 软链巡检与清理

```sh
# 列出当前已软链的组件及状态
webc add --list

# 校验悬空、指向错误或同名冲突的实体目录，异常时返回非零退出码
webc add --check

# 清理不再被项目源码或传递依赖引用的软链
webc add --prune
```

`webc check` 与提交钩子也会自动执行软链校验，防止失效链接进入代码库。
