# Liquid Glass Unified Button System

Based on `Lg` design tokens, provides uniform-specification standard buttons, primary action buttons, warning buttons, circular tool buttons, and inline icon buttons.

## Usage Examples

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Style Class Descriptions

- `.Btn`: standard glass pill button; supports `.Main` (primary blue) and `.Err` (warning red) modifiers
- `.BtnC`: `44x44px` circular floating tool button with built-in `.Ico` icon placeholder
- `.BtnIco`: `32x32px` compact inline icon button (resists layout compression)
