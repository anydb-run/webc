# Liquid Glass Unified Button System

Based on `Lg` design tokens, provides uniform-specification standard buttons, primary action buttons, warning buttons, circular tool buttons, and inline icon buttons.

## Usage Examples

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Style Class Descriptions

- `.Btn`: A standard glass capsule button, supporting the `.Main` (primary blue), `.Err` (alert red), and `.Pill` (rounded liquid-glass pill) modifiers
- `.BtnC`: A `44x44px` circular floating action button, supporting `.Sm` (`28x28px` compact small circle button), with a built-in `.Ico` icon placeholder
- `.BtnIco`: A `32x32px` inline icon button (auto-prevents crowding)
