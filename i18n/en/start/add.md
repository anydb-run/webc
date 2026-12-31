# Component Reuse and Symlink Management

`webc add` reuses shared components via Git and relative-path symlinks, eliminating the need to list numerous fine-grained frontend components in `package.json`.

`webc init` and `bun i` (which triggers `webc hook install`) will concurrently prepare `../webc` and `../skill` in the parent directory and create initial symbolic links; use `webc add` for routine addition of component references, inspections, or cleanup of unused symbolic links.

## How It Works

- By default, it maintains a shared repository at `../webc` in the parent directory of the current project (cloned automatically on first run, then fast-forwarded on subsequent pulls)
- It scans the site's source code, configured styles, and enabled built-in views to identify all referenced components and resolve their transitive dependencies
- It creates relative-path symlinks under `ext/webc/` (which can be overridden with `ext:` in `site.nt`) pointing to `../webc/ui/<Comp>`
- If there are uncommitted changes in the workspace, `git pull` is skipped; if the pull fails, an error is thrown directly. For offline development, add `--no-pull` to reuse the local copy

## Common Commands

```sh
# Automatically scan project references and synchronize all required components and their transitive dependencies
bun run add

# Explicitly symlink a specified component
webc add Copy Toast

# Skip `git pull` and reuse the existing `webc` repository in the parent directory
webc add --no-pull

# Directly specify a local UI directory, skipping cloning and pulling
webc add --from ../webc/ui

# Specify a custom repository URL
webc add --repo https://github.com/anydb-run/webc.git
```

Common parameters:

- `--ext` / `--out`: Override the target directory. By default, it reads the `ext` setting from `site.nt`; if not configured, it uses `ext/webc`
- `--site-dir`: Specify the site directory to scan for enabled built-in views. The default is `site`
- `--pull` / `--no-pull`: Control whether to execute `git pull`. The default is `true`

## Multilingual Runtime Dependencies

Components that use `$i18n` depend on `$i18n/_.js` via relative imports.

- When you run commands like `webc add Copy`, `$i18n` and its transitive dependencies are automatically added
- When installing separately, wrap the name in single quotes to prevent the shell from expanding `$i18n` as an environment variable:

```sh
webc add '$i18n'
```

## Referencing Public Components in Private Components

Site-specific private components are placed in `ui/<Comp>/`. When referencing a public component that has already been symlinked, simply use a relative path for the import:

```js
import '../Btn/_.js'
import copy from '../../ext/webc/Copy/_.js'
```

## Symlink Inspection and Cleanup

```sh
# List currently symlinked components and their status
webc add --list

# Check for dangling, mispointed, or conflicting entity directories. Returns a non-zero exit code if issues are found
webc add --check

# Clean up symlinks that are no longer referenced by the project source code or its transitive dependencies
webc add --prune
```

`webc check` and commit hooks also automatically perform symlink validation to prevent broken links from being committed to the codebase.
