# Lightweight Secure Markdown Rendering Component

Renders Markdown text into seamless canvas layout nodes, filters out dangerous link protocols, and embeds `Code` blocks with copy buttons.

## Integration Essentials

Pass in a container and Markdown text to render the body content; code blocks and copy buttons are mounted by the component. If the caller has already generated static HTML, use `mdHydrate(root)` to take over code blocks, avoiding redundant rendering of the body.

## Usage Example

```js
const [setMd, unmount] = Md(host, '# Title\n\nBody content')
```

The code text will be displayed immediately. When a code block is encountered, `Code` and `Copy` are loaded; during this time, a small `Load` indicator appears in the top-right corner. Even if loading fails, you can still manually select the text. Create rendering options via `mdOptions()` in [markdown](https://webc.site/zh/ui/markdown) and pass them as the fourth parameter. Call `setMd(next_md, next_opt)` to update the content, and call `unmount()` when unmounting.

## Multiple flowcharts in a single document

Each flowchart should be written in its own `mermaid` code block. The first flowchart triggers the renderer download; subsequent ones share that same load. While waiting, [Load](../Load/) is displayed at the position of each flowchart. Articles with no flowcharts will not download the renderer.

For example, the two flowcharts below can use the same node IDs without affecting each other.

```mermaid
flowchart LR
  A[Edit article] ==>|Save| B[Generate page]
```

```mermaid
graph LR
  A[Open page] ==>|Load on demand| B[Display flowchart]
```

If module loading fails, the chart type is unsupported, or the chart contains no nodes, the corresponding source code is preserved. After the content is updated or the component is unmounted, stale loading tasks will not overwrite new content.

## Parameters and Exports

- Default export `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: mounts the document container and returns `[setMd, unmount]`. `setMd(next_md, next_opt)` replaces the body and options.
- `codeMount(host, code, lang)` lets you customize code blocks. `host` is the code-block placeholder node, `code` is the code text, and `lang` is the fence language identifier. The second value in the return tuple serves as the unmount function. Passing this callback takes over all code blocks, including flowcharts.
- `opt` accepts the rendering options of [markdown](https://webc.site/zh/ui/markdown), including `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender`, and `font_url`.
- Optional callback `onTitle(title)` synchronously receives the first-level heading from the first line on the initial render and each time the body is replaced. When there is no heading, it receives an empty string. It can be used directly to update the popup title.
- If you only need to read the title and metadata, import `mdBrief` from `@webc.site/ui/markdown.js` to avoid loading the component styles.
- Named export `mdSplit(md_text = '')`: extracts the first `# ` heading as a brief and returns `[brief, body, meta]`.
- Named export `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renders the content directly into the specified node and returns a cleanup function.
- Named export `mdHydrate(root)`: loads the renderer for flowcharts and the copy button for regular code blocks on static pages. The returned unmount function restores the original nodes.
