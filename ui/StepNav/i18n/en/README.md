# Navigating forward and backward within the same container

Each time you open the next page, first clear the nodes and listeners of the previous page. When returning, call the specified function to rebuild the page without caching form content such as passwords or verification codes.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Details' : 'List', 'Back to List')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'View Details')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` mounts a new page and returns `[header, un_li]`. Add the cleanup function for this page to `un_li`.
- Call `header()` once when a title is needed. Use `init(title, backLabel)` to update the text, or place the tab bar in `head`. Call `setBack(fn)` to change the back action; pass `undefined` to hide the back button.
- `nav.back()` has the same effect as clicking the back button. Call `nav.unmount()` when leaving the container.
