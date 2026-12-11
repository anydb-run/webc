# Lightweight Secure Markdown Rendering Component

Renders Markdown text into seamless canvas layout nodes, filters out dangerous link protocols, and embeds `Code` blocks with copy buttons.

## Usage Example

```js
const [setMd, unmount] = Md(host, '# Title\n\nBody content')
```

## Parameters and Exports

- Default export `Md(dom, md_text)`: mounts the document container and returns `[setMd, unmount]`
- Named export `mdSplit(md_text)`: extracts the first `# ` line as the summary, returning `[brief, body]`
- Named export `mdRender(host, md_text)`: renders the content directly into the specified node and returns a cleanup function
- Export `mdHydrate(root)` by name: Automatically wraps `pre.MdCode` code blocks for static rendering with a container and mounts a `Copy` button, returning the unmount function.
