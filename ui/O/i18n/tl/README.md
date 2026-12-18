# Subheading para sa seksyon ng asul na bilog

Isang magaan na heading ng kabanata na may marka ng asul na hollow circle na `#0071e3`, na sumusuporta sa pag-attach ng mga karagdagang control slot sa kanang bahagi.

## Halimbawa ng paggamit

```js
const [setTitle, unmount] = O(section_el, 'Dokumentasyon ng component')
```

## Mga parameter at return value

- `dom`：Ang host node kung saan i-mount
- `title`：Teksto ng heading
- `rightRender(extra)`：Opsyonal na rendering function para sa kanang slot, na maaaring mag-return ng cleanup function
- Nagre-return ng `[setTitle, unmount]`：Ang function para i-update ang heading at ang function para sa cleanup sa pag-unmount
