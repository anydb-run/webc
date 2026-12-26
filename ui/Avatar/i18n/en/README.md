# Circular Avatar

Run `webc add Avatar`. Displays avatars in the account list or profile, with the image center-cropped into a circle.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` mounts the image and returns an unmount function. Omit the alt text when a nickname already appears beside the image.
- No need to mount when there is no avatar URL. If the image fails to load, the component removes itself—no initial letter, placeholder, or broken image is shown.
- For static avatars, use the named export `avatarClass(dom, cls, alt?)`. Set `background-image: url('./svg/sunset.svg')` on `.Avatar.Sunset`, then call `avatarClass(host, 'Sunset', 'Mira')`. The return value is likewise an unmount function.
- The default diameter is 40 pixels; set `--avatar-size` on the container to adjust the size. Call `unmount()` when leaving the page.

[Auth](https://webc.site/zh/ui/Auth) uses the optional avatar URL from the account list. The avatar sits at the end of each account row. Avatars of signed-out accounts are rendered with a grayscale filter; all other accounts retain their original colors.
