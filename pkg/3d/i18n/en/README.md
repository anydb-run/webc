# @webc.site/3d

WGSL minifier, Rspack loader, and WebGPU validation benchmark CLI for WebC 3D assets. Zero runtime dependencies, no browser-side decoding required.

Component preview and site build share the same shader compression logic. The preview entry is generated in memory without writing temporary scripts. The script uses the compressor via the default export `import pack from '@webc.site/3d'`.

## Installation and automatic minification

Install as an optional dev dependency:

```sh
bun i -D @webc.site/3d
```

Once `@webc.site/3d` is installed in the project, `@webc.site/rsbuild` automatically uses `@webc.site/3d/loader.js` during production builds to minify all `*.wgsl.js` files; sites without this package installed are completely unaffected.

## CLI

- `webc-3d mesh <asset directory...>`: Inspect the generated index, chunk boundaries, and Safari compatibility without opening a browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Minify the shader and output raw / gzip / Brotli sizes and compression ratios
- `webc-3d check <shader.wgsl.js...>`: Use `--browser chrome|webkit|safari|both|all` to select the browser (default `chrome`; `both` runs headless `chrome` and offscreen `webkit`), compiles both expanded and minified forms, and exits with a non-zero status if errors or warnings are present
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Reads `bench.js` from the asset directory and measures shader size, initialization time, CPU and WebGPU duration
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Exports per-phase screenshots per `bench.js`; when `--diff` is specified, outputs pixel error statistics
- `webc-3d preview <assetDir> [-p 3200]`: Start a live preview server with light/dark background switching and frame rate display
- `webc-3d audit <target>`: Audits a build directory or URL; defaults to headless `chrome`, with `--browser webkit` to run macOS offscreen WebKit and `--browser both` to run the headless dual-engine setup; use `--paths` to specify pages, `--viewports` to specify viewports, and `--wait` to set the post-ready wait in milliseconds; the home page with a 3D title verifies glyph contrast after stroke rendering (URL mode cannot capture early-load errors)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` directly validates the component, skipping site building and page auditing. To view the animation separately, run `webc-3d preview ui/Captcha3d` and click the screen to replay it. The component's `bench.js` can specify the height via `cssHeight`, generate sample bytes in Bun using `fixture()`, and the browser's `poseMake(data)` accepts this sample.
- `webc-3d verify <buildDir> <assetDir...> -o <outputDir>`: Pre-delivery checks for meshes, shaders, benchmarks, keyframes, and live pages; reuses a single headless browser or Safari automation window per run, releasing it on completion, error, or interrupt signal; defaults to the headless dual-engine `both` (`chrome` + offscreen `webkit`), launches a real Safari window only when `--browser safari` or `all` is explicitly specified; supports `WEBC_SAFARI_DRIVER=mcp` to invoke the system MCP driver and `WEBC_SAFARI_DRIVER=tp` to validate the technical preview build; returns a non-zero status on failure
- The offscreen `webkit` driver source lives in `native/webkit/`; on first run it automatically compiles with `zig cc` (falling back to `/usr/bin/clang`) and caches the result in `.cache/webkit-runner`
- When Safari automation is not authorized, the tool attempts non-interactive authorization only; if permissions are missing or a password is required, it raises an error immediately

## Shader constraints

- Use only English identifiers, decimal floating-point constants, and line comments; block comments will cause minification to fail
- Preserve entry point names (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), attribute names, and vector components
- After modifying minification rules, use `webc-3d check` and `webc-3d shot --diff` to verify compilation and visual equivalence
