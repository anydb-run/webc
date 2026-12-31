# AI Collaboration and Skill Specifications

The shared specification repository `webc.skill` collects refined rules for coding agents, stored uniformly in the `../skill/<language>/` directory at the same level as the site repository, ensuring all projects share the same specifications without mixing in site-specific private conventions.

## Automatic Integration

- Both shared repositories `webc` and `webc.skill` are shallow-cloned by default via HTTPS into the project parent directory (`../webc` and `../skill`), driven by `zx` with command echoing
- Initialize a new site: running `webc init my-site` in the workspace directory concurrently shallow-clones (if absent) or fast-forwards (if present and clean) `webc/` and `skill/`, then creates the site and automatically sets up symlinks for `ext/webc/` and `skill/` (language directories fall back as `lang -> en -> zh`)
- In the WebC source repository: running `bun i` automatically executes `init.js`; if `../skill` does not exist it is shallow-cloned first, then the entire `skill/` directory is symlinked to `../skill/<lang>` according to the `from:` language in `i18n.nt`
- In a downstream site: running `bun i` triggers `webc hook install`, which concurrently clones or fast-forwards `../webc` and `../skill`, installs `.githooks/pre-commit`, and completes symlinks for `ext/webc/` and `skill/*.md` (existing local files are not overwritten)
- For offline use or when using a custom mirror, run `webc hook install --no-pull`, `--repo <url>`, or `--webc-repo <url>`

## Core Specification Files

- [Built-in Component Quick Reference](../../../skill/ls.md): lists all 96 published modules and their purposes across 13 categories for quick lookup of reusable capabilities before implementing new features
- [JS Code Conventions](../../../skill/js.md): pure functions without `class`, arrow functions, combined `const` declarations, list variable naming, and English comment rules
- [Component Development Guidelines](../../../skill/webc.md): layered mounting, pointer input, on-demand loading, request callback injection, and Safari compatibility troubleshooting
- [Downstream Site Manual](../../../skill/site.md): site directory responsibilities, common commands, `webc add` symlink synchronization, and the `webc eject` override workflow
- [Module Splitting and Reuse](../../../skill/reuse.md): when to push shared logic downward and cross-module reuse boundaries
- [3D Asset Specifications](../../../skill/3d.md): WebGPU, WGSL shader compression, and 3D component performance constraints
- [Documentation Guidelines](../../../skill/doc.md): general technical documentation structure, language style, and formatting conventions
- [Component Documentation Guidelines](../../../skill/uiDoc.md): writing component READMEs, the `publish: false` draft state, and demo responsibility allocation
- [Code Review Guidelines](../../../skill/review.md): pre-commit defect checks, redundancy cleanup, and security verification
- [Translation Refinement Guidelines](../../../skill/i18n.refine.md): multilingual translation proofreading and terminology consistency requirements

## Recommended Collaboration Workflow

1. Reference key specifications such as `skill/ls.md`, `skill/site.md`, `skill/js.md`, and `skill/webc.md` in the project root `AGENTS.md`
2. When receiving a new requirement, first check `skill/ls.md` to determine whether to reuse an existing component via `webc add` or create a private component with `webc new`
3. After completing the implementation, run `bun run check` and `bun test` in sequence, then complete desktop and mobile browser acceptance testing in `bun dev` (`http://127.0.0.1:3000`)
4. If the site also adds new Chinese documentation or entries, execute the translation command to synchronize other languages only after confirming the content is finalized
