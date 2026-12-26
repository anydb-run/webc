# Divvirzienu saistīšana starp lokālo glabātuvi un lapas stāvokli

Pārlūkprogrammā virknes tiek saistītas pēc atslēgas nosaukuma. Atkārtoti izmantojiet [store](https://webc.site/zh/ui/store), lai lasītu un rakstītu localStorage, [rx](https://webc.site/zh/ui/rx), lai sinhronizētu tās pašas lapas instances, un [dom](https://webc.site/zh/ui/dom), lai kopīgotu storage klausīšanos starp cilnēm.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` pieņem netukšu atslēgas nosaukumu un atjaunināšanas funkciju. Pirmās saistīšanas laikā tas nekavējoties izsauc `apply(value)`. Ja ieraksta nav vai glabātuve nav pieejama, tiek nodota tukša virkne.
- `save(value)` ieraksta virkni un paziņo citām saistībām ar tādu pašu nosaukumu, nesūtot atpakaļ sākotnējam izsaukējam. Ja vērtība atkārtota, paziņojums netiek sūtīts. Mainot vai dzēšot ierakstu citā cilnē, atslēga tiek pārlasīta.
- Dažādiem laukiem izmantojiet dažādus atslēgas nosaukumus. Pat ja glabātuve nav pieejama, joprojām var sinhronizēt pašreizējā lapā jau piesaistītās instances.
- `unbind()` atceļ saistību un atspējo šajā reizē atgriezto rakstīšanas funkciju. To var atkārtoti izsaukt.
