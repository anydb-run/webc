# Hautatu mozketa-eremua jatorrizko irudian

Klikatu goiko miniaturan; bost proportzio desberdinetan proba-mozketak egin daitezke jatorrizko irudiarekin. Adibidea aldatzean, hautaketa-markoa irudiaren erdigunera itzultzen da. Beheko igotze-ikonoaren bidez, tokiko irudi bat hauta daiteke.

Jatorrizko irudiak mozketa-eremuaren zabalera osoa betetzen du proportzioari jarraituz. Irudiaren altuera ikus-eremuaren altueraren 40% baino handiagoa denean, irristatu daiteke ikusteko; telefono mugikorrean, hautaketa-markotik kanpora gorantz edo beherantz irrista daiteke. Aurrebista eta igotze-botoiak beti agertzen dira mozketa-eremuaren azpian.

Arrastatu hautaketa-markoa haren kokapena aldatzeko; arrastatu edozein izkina edo bi hatzekin bere tamaina aldatzeko. Markotik kanpora klik eginez gero, markoa toki horretara mugitzen da. Behean, erabiltzaile-irudi biribilaren aurrebista denbora errealean erakusten da; esportatzean, karratuaren lau izkinak mantentzen dira.

## Mozketa-tamaina minimoa

`ImgCrop(dom, url, onReady?, min_size?)` funtzioaren laugarren parametroak mozketa-markoaren jatorrizko irudiko minimo-albo-luzera adierazten du, pixeletan; balio oso positibo bat eman behar da. Balio lehenetsia 128 px-eko erabiltzaile-irudi bat 2x pantailan bistaratzeko kalkulatzen da; minimo-albo-luzera 256 pixel da. Gailu guztiek irizpide bera erabiltzen dute, eta emandako balioa zuzenean aplikatzen da.

Adibidez, `ImgCrop(dom, url, undefined, 320)` deialdiak eskatzen du hautaketa-markoak gutxienez 320 × 320 pixel izatea. Jatorrizko irudiaren alboetako batek 330 pixel baino gutxiago baditu, interfazeak irudi berri bat hautatzeko mezu bat erakusten du. Esportatutako 512 × 512 irudiak jatorrizkoa handitu gabe mantendu behar bada, eman `512` balioa.

## Gorde irudia

Gorde botoia kanpoko formularioan jartzen da. Erabiltzaileak gorde botoia sakatzen duenean, deitzaileak `file()` bidez lor dezake mozketa-emaitza.

Jatorrizko irudian fokua ezarri ondoren, norabide-teklak erabil daitezke hautaketa-markoa mugitzeko; Shift sakatuta, pixeleka doitu daiteke. Gehitzaile-tekla markoa handitzeko erabiltzen da, eta ken-tekla txikitzeko.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` balioa uneko erabiltzaile-irudiaren helbidea izan daiteke, edo tokiko fitxategi baten behin-behineko helbidea. Dominiu desberdinetako irudiek eskatzen dute irudi-zerbitzuak orrialde honi CORS bidez irakurtzen uztea. Aurrebistaren eskuineko igotze-ikonoan klik eginez, JPG, PNG edo WebP irudi bat berriz hauta daiteke.
- `onReady(ready)` aukeran dago. Istripua edo irudi-aldaketa hastean, `false` balioa pasa behar da. Irudia deskodetzen ari den bitarian [Load](https://webc.site/zh/ui/Load) erakusten da; tamaina egokia bada eta aurrebista marraztu ondoren `true` balioa pasatzen da.
- `stage` elementuak jatorrizko irudia eta hautaketa-markoa erakusten ditu, eta teklatuaren fokua jasotzen du. `canvas` elementuak mozketa-urrebista erakusten du.
- `file()` funtzioak 512 × 512 pixel-eko PNG fitxategi bat itzultzen du modu asinkronoan. Irudia prest ez dagoenean, `null` itzultzen du. Osagaiak mozketa soilik egiten du; igotze-lana deitzaileak kudeatzen du.
- `unmount()` funtzioak osagaia kendzen du eta irudi-aldaketek barnean sortutako behin-behineko helbideak askatzen ditu. Deitzaileak askatu beharko ditu deskargatzearen ondoren emandako behin-behineko helbideak.
