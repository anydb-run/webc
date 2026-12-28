# Pagpili ng Rehiyon ng Paghahati sa Orihinal na Larawan

I-click ang thumbnail sa itaas upang subukang hatiin ang orihinal na larawan gamit ang limang magkakaibang ratio. Kapag nagpapalit ng halimbawa, babalik sa gitna ng larawan ang selection box. Piliin ang lokal na larawan gamit ang upload icon sa ibaba.

Pupunan ng orihinal na larawan ang lapad ng crop area ayon sa ratio nito. Kapag lumampas ang taas ng larawan sa 40% ng taas ng viewport, maaari itong i-scroll. Sa mobile, maaaring i-swipe pataas o pababa mula sa labas ng selection box. Palaging nasa ibaba ng crop area ang mga button ng preview at upload.

I-drag ang selection box upang i-adjust ang posisyon nito, o i-drag ang anumang sulok o gamitin ang dalawang daliri upang palitan ang laki. I-click ang labas ng box upang ilipat ang selection box sa lokasyong iyon. Sa ibaba, makikita ang real-time na preview ng bilog na avatar; sa pag-export, mananatili ang apat na sulok ng square.

## Pinakamaliit na Sukat ng Crop

Ang ikaapat na parameter ng `ImgCrop(dom, url, onReady?, min_size?)` ay ang pinakamaliit na haba ng gilid ng crop box sa orihinal na larawan, sa unit na pixel, at dapat positibong integer. Ang default ay nakabatay sa komputasyon ng 128px na avatar na ipinapakita sa 2x screen, kaya ang pinakamaliit na gilid ay 256 pixel. Parehong standard ang ginagamit sa iba't ibang device, at direktang magiging epektibo ang ipinasa na halaga.

Halimbawa, ang `ImgCrop(dom, url, undefined, 320)` ay nangangahulugang hindi bababa sa 320 × 320 pixel ang selection box. Kung may anumang gilid ng orihinal na larawan na mas maikli sa 320 pixel, magpapakita ang interface ng mensahe upang pumili ulit ng larawan. Kung kailangang tiyaking hindi palalakihin ang orihinal na larawan sa in-export na 512 × 512 na larawan, ipasa ang `512`.

## Pag-save ng Larawan

Nasa outer form ang save button. Kapag i-click ng user ang save, kukunin ng caller ang resulta ng crop gamit ang `file()`.

Pagkatapos i-focus ang orihinal na larawan, gamitin ang arrow keys upang ilipat ang selection box; habang pindot ang Shift, maaaring i-adjust per pixel. Palakihin ang selection box gamit ang plus key, at ipaliit gamit ang minus key.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- Maaaring current avatar URL o temporary URL ng lokal na file ang `url`. Kailangang payagan ng image service ang current page na magbasa ng cross-origin na larawan gamit ang CORS. I-click ang upload icon sa kanan ng preview upang pumili ulit ng JPG, PNG, o WebP na larawan.
- Opsyonal ang `onReady(ready)`. Kapag nagsisimulang mag-load o magpalit ng larawan, ipasa ang `false`. Habang pine-decode ang larawan, ipapakita ang [Load](https://webc.site/zh/ui/Load). Ipapasa lamang ang `true` kapag tama na ang sukat at natapos nang i-render ang preview.
- Ipinalilabas ng `stage` ang orihinal na larawan at selection box, at tumatanggap ito ng keyboard focus. Ipinalilabas naman ng `canvas` ang crop preview.
- Binibigay ng `file()` nang asynchronous ang 512 × 512 na PNG file. Kung hindi pa handa ang larawan, `null` ang ibinabalik. Responsibilidad lamang ng component ang crop; ang upload ay hahawakan ng caller.
- Aalisin ng `unmount()` ang component at i-release ang mga temporary URL na nabuo sa internal na pagpapalit ng larawan. Ang ipinasang temporary URL ay kailangang i-release ng caller pagkatapos ng unmount.
