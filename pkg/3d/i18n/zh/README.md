# @webc.site/3d

面向 WebC 3D 资产的 WGSL 压缩器、Rspack 加载器与 WebGPU 校验基准命令行工具。零运行时依赖，浏览器无需解码。

组件预览与站点构建共用着色器压缩逻辑。预览入口在内存中生成，不写临时脚本。脚本通过默认导出 `import pack from '@webc.site/3d'` 使用压缩器。

## 安装与自动压缩

作为可选开发依赖安装：

```sh
bun i -D @webc.site/3d
```

项目安装了 `@webc.site/3d` 后，`@webc.site/rsbuild` 在生产构建时会自动使用 `@webc.site/3d/loader.js` 压缩所有 `*.wgsl.js` 文件；未安装该包的站点完全不受影响。

## 命令行

- `webc-3d mesh <资产目录...>`：检查生成的索引、分段边界与 Safari 兼容性，无需打开浏览器
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：压缩着色器并输出 raw / gzip / Brotli 体积与压缩比
- `webc-3d check <shader.wgsl.js...>`：使用 `--browser chrome|webkit|safari|both|all` 选择浏览器（默认 `chrome`，`both` 为无头 `chrome` 与离屏 `webkit`），同时编译展开态与压缩态，存在错误或警告时以非零状态退出
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：读取资产目录内的 `bench.js`，测量着色器体积、初始化、CPU 与 WebGPU 耗时
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：按 `bench.js` 导出各阶段截图，指定 `--diff` 时输出像素误差统计
- `webc-3d preview <assetDir> [-p 3200]`：启动带深浅背景切换与帧率显示的实时预览服务
- `webc-3d audit <target>`：检查构建目录或网址；默认使用无头 `chrome`，可用 `--browser webkit` 跑 macOS 离屏 WebKit、`--browser both` 跑无头双引擎；用 `--paths` 指定页面，用 `--viewports` 指定视口，用 `--wait` 指定就绪后等待毫秒数；带立体标题的首页会在描边结束后核验字形对比度（网址模式无法捕获加载初期错误）
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` 直接验收组件，跳过站点构建和页面审计。要单独看动画，可运行 `webc-3d preview ui/Captcha3d`，点击画面重播。组件的 `bench.js` 可通过 `cssHeight` 指定高度，通过 `fixture()` 在 Bun 中生成样例字节，浏览器的 `poseMake(data)` 接收该样例。
- `webc-3d verify <构建目录> <资产目录...> -o <输出目录>`：交付前检查网格、着色器、基准测试、关键帧与真实页面，同一轮复用单个无头浏览器或 Safari 自动化窗口并在结束、报错或收到中断信号时释放；默认使用无头双引擎 `both`（`chrome` + 离屏 `webkit`），仅在显式指定 `--browser safari` 或 `all` 时拉起真实 Safari 窗口，支持 `WEBC_SAFARI_DRIVER=mcp` 调用系统 MCP 驱动、`WEBC_SAFARI_DRIVER=tp` 单独验证技术预览版，失败时返回非零状态
- 离屏 `webkit` 驱动源码位于 `native/webkit/`，首次运行自动使用 `zig cc`（回退 `/usr/bin/clang`）编译并缓存于 `.cache/webkit-runner`
- Safari 自动化未授权时，工具仅尝试免交互授权；缺少权限或要求输入密码时直接报错

## 着色器约束

- 仅使用英文标识符、十进制浮点常量与行注释；块注释会使压缩失败
- 保留入口名（`vertex`、`fragment`、`flatVertex`、`flatFragment`、`compute`）、属性名与向量分量
- 修改压缩规则后，使用 `webc-3d check` 与 `webc-3d shot --diff` 校验编译与画面等价
