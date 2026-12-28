# Select a crop area on the original image

Click the thumbnail above to try cropping the original image in five different aspect ratios. When switching examples, the selection box returns to the center of the image. The upload icon below lets you select a local image.

The original image scales to fill the width of the cropping area proportionally. If the image height exceeds 40% of the viewport height, you can scroll to view it; on mobile, swipe up or down from outside the selection box. The preview and upload buttons always remain below the cropping area.

Drag the selection box to adjust its position, or drag any corner or use two fingers to resize it. Clicking outside the box moves it to that location. A circular avatar preview updates in real time below; the exported result retains all four corners of the square.

## Minimum Crop Size

The fourth parameter of `ImgCrop(dom, url, onReady?, min_size?)` specifies the minimum side length of the crop box on the original image, in pixels. Pass a positive integer. The default is calculated based on a 128px avatar displayed on a 2x screen, giving a minimum side length of 256 pixels. The same standard applies across all devices, and the value you pass takes effect directly.

For example, `ImgCrop(dom, url, undefined, 320)` requires the selection box to be at least 320 × 320 pixels. If either side of the original image is less than 320 pixels, the interface prompts you to select a different image. To ensure the exported 512 × 512 image does not upscale the original, pass `512`.

## Save Image

Keep the save button in the outer form. When the user clicks Save, the caller retrieves the crop result via `file()`.

After focusing the original image, use the arrow keys to move the selection box; hold Shift to nudge it pixel by pixel. Use the plus key to enlarge the box and the minus key to shrink it.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` can be the current avatar URL or a temporary URL for a local file. Cross-origin images require the image service to allow the current page to read them via CORS. Click the upload icon to the right of the preview to reselect a JPG, PNG, or WebP image.
- `onReady(ready)` is optional. Pass `false` when loading begins or when switching images. [Load](https://webc.site/zh/ui/Load) is displayed while the image is decoding. `true` is passed only after the dimensions are valid and the preview rendering is complete.
- `stage` displays the original image and the selection box, and receives keyboard focus. `canvas` displays the crop preview.
- `file()` asynchronously returns a 512 × 512 PNG file. Returns `null` while the image is not ready. The component only handles cropping; uploading is left to the caller.
- `unmount()` removes the component and releases temporary URLs created by internal image changes. Temporary URLs passed in should be released by the caller after unmounting.
