# Short Underscore Tab Bar

Run `webc add TabLine`. Ideal for switching between several views in the same area, such as "Recently Read" and "My Favorites". The active tab is marked with dark text and a short underscore. Use [Tab](https://webc.site/zh/ui/Tab) if you need a built-in content panel or need to persist selections.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Reading History', ['Recently Read', 'My Favorites'])
```

- `TabLine(dom, value_li, active_val, onChange)` mounts tabs in sequence. Values can be numbers or strings. The page is responsible for rendering the initial content.
- `init(title, label_li)` sets the accessibility name and all tab labels in one call. Call it again when switching languages to preserve the selected tab and focus.
- Click or use the left/right arrow keys to switch tabs. `Home` and `End` jump to the first and last tab. When the selected value changes, `onChange(value, keyboard)` is called. No return value is needed. `keyboard` indicates the switch was made via arrow keys or Home/End, which is useful for restoring focus after rebuilding a form.
- `setVal('saved')` actively switches the tab. `setVal('saved', false)` only syncs the selection state. Call `unmount()` when leaving the page.

[Auth](https://webc.site/zh/ui/Auth) combines this component with [DropChoice](https://webc.site/zh/ui/DropChoice). Phone password and SMS login share a single tab, with the dropdown menu marking the current method.
