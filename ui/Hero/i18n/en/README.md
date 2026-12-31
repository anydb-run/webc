# Adaptive Homepage Hero Layout

On wide screens, the title, introduction, and action buttons are arranged on the left, with the logo on the right. On narrow screens, the logo and title are placed side by side and centered, with the introduction and buttons each occupying a full row. When switching between layouts, existing nodes and animation progress are preserved.

## Integration Example

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">A new development paradigm built for AI</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">All Components</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentation</a>
      </div>
    </div>
  </div>
</section>
```

## Usage Notes

- The component provides styling only; no mount function call is required. The logo can be an image or a container containing a canvas. Interaction handling and cleanup are the consumer's responsibility.
- Both the introduction and action areas are optional. On narrow screens, two buttons are equal in width, and a single button fills the entire action area. Long text can wrap.
- Set `--hero-title` and `--hero-title-sm` on the root node to adjust the title font size for wide and narrow screens. The primary button follows `--bg-main`.

## Using the Brand Wordmark

Add `Branded` to the root node, use `<h1><span>Brand Name</span></h1>` to preserve the heading text, and set `--hero-aspect` to the logotype aspect ratio. The logotype SVG source is imported via JS `?raw` and passed to [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` is no longer used. On narrow screens, subtract the gap from the total width and divide by the logotype aspect ratio plus one to get the shared height of the icon and logotype. If the icon has equal transparent padding on all four sides, specify the per-side padding ratio with `--hero-inset`. On wide screens, the icon is sized to match the left-side content height, with a size cap when space is insufficient. Print and forced-colors modes display the original heading.

`--hero-wide` and `--hero-narrow` control the maximum width of the wide-screen Chinese text area and the narrow-screen content group, respectively. The intro section uses `--hero-ink` and `--hero-edge` to control the text color and bottom-edge color. The template sets `--hero-chars` at the root node as the initial first-screen value based on the current translation length; when `heroView` is enabled, the pure-script component [textFit](../../../textFit/i18n/zh/README.md) is also mounted, which automatically computes the best-fitting `--hero-size` for each locale via offscreen canvas measurement and dynamic programming. Chinese full-width characters have a minimum size of 16 px; the maximum is 22 px on narrow screens and 26 px on wide screens. Short phrases are aligned using letter-spacing.

When the logotype needs to animate with the icon, use the heading structure from the [3D logotype](../../../Word3d/i18n/zh/README.md). The static fallback image is passed in via JS by [Stage3d](../../../Stage3d/i18n/zh/README.md) and mounted on demand. The [3D text description](../../../Text3d/i18n/zh/README.md) strokes outlines in reading order and fills color in sync with the logotype. When dynamic effects are disabled, the original text is displayed.
