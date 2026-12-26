# Liquid Glass Unified Button System

Based on `Lg` design tokens, provides uniform-specification standard buttons, primary action buttons, warning buttons, circular tool buttons, and inline icon buttons.

## Key Integration Points

Import `./ui/Btn/_.js` at the component entry point. Button events are bound by the caller. Set `button.disabled = true` when a request is dispatched, then restore it based on the business state upon completion. Keep the button disabled while a CAPTCHA countdown is in progress. Icon-only buttons must provide an accessible label.

## Usage Examples

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Style Class Descriptions

- `.Btn`: A standard glass capsule button, supporting the `.Main` (primary blue), `.Err` (alert red), and `.Pill` (rounded liquid-glass pill) modifiers
- `.Btn.Add` displays a plus sign that changes color with the text, remaining visible on hover and press. Can be combined with `.Main` and `.LgBtn`.
- `.Btn.Multiline`: Long text automatically wraps, and the button grows taller to fit the content, making it suitable for side-by-side operations on narrow screens.
- `.BtnC`: A `44x44px` circular floating action button, supporting `.Sm` (`28x28px` compact small circle button), with a built-in `.Ico` icon placeholder
- `.BtnP`: A text pill button that shares the same glass capsule base as `.BtnC` (`44px` height, auto width); `.A` indicates the active item (inset shadow)
- `.BtnIco`: A `32x32px` inline icon button (auto-prevents crowding)
