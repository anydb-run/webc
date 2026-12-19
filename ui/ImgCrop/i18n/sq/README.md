# Zgjidhni zonën e prerjes mbi imazhin origjinal

Bëni klikim mbi miniaturën e sipërme për të provuar prerjen me pesë raporte të ndryshme të imazhit origjinal. Kur ndërroni shembullin, korniza kthehet në qendër të imazhit. Me ikonën e ngarkimit poshtë mund të zgjidhni një imazh lokal.

Imazhi origjinal mbush sipas raportit të tij gjerësinë e zonës së prerjes. Kur lartësia e imazhit tejkalon 40% të lartësisë së dritares, mund të lundroni për ta parë; në celular, mund të rrëshqisni lart e poshtë nga jashtë kornizës. Butonat e parashikimit dhe të ngarkimit qëndrojnë gjithmonë poshtë zonës së prerjes.

Lëvizni kornizën për të rregulluar pozicionin, ose tërhiqni ndonjë cep dhe përdorni dy gishta për të ndryshuar madhësinë. Bëni klikim jashtë kornizës për ta zhvendosur aty. Poshtë parashikohet në kohë reale një avatar i rrumbullakët; gjatë eksportit ruhen të katër cepet e katrorit.

## Madhësia minimale e prerjes

Parametri i katërt i `ImgCrop(dom, url, onReady?, min_size?)` përcakton gjatësinë minimale të brinjës së kornizës së prerjes mbi imazhin origjinal, në pikselë, dhe duhet të jetë një numër i plotë pozitiv. Vlera parazgjedhese llogaritet duke bazuar në një avatar prej 128px të shfaqur në një ekran me dyfishim pikselor, pra gjatësia minimale është 256 pikselë. I njëjti standard zbatohet në pajisje të ndryshme, ndaj vlera e dhënë zbatohet drejtpërdrejt.

Për shembull, `ImgCrop(dom, url, undefined, 320)` kërkon që korniza të jetë të paktën 320 × 320 pikselë. Nëse ndonjë anë e imazhit origjinal është më e shkurtër se 320 pikselë, ndërfaqja do të kërkojë zgjedhjen e një imazhi tjetër. Nëse duhet të sigurohet që imazhi i eksportuar 512 × 512 të mos e zmadhojë imazhin origjinal, përcaktoni `512`.

## Ruajtja e imazhit

Butoni i ruajtjes ndodhet në formularin e jashtëm. Kur përdoruesi bën klikim mbi Ruaje, pjesa që thërret funksionin merr rezultatin e prerjes përmes `file()`.

Pasi të vendosni fokusin mbi imazhin origjinal, përdorni tastet me shigjeta për të lëvizur kornizën; mbani shtypur Shift për rregullime të imëta me një piksel. Përdorni tastin e plusit për ta zgjeruar kornizën dhe atë të minusit për ta tkurrur.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` mund të jetë adresa e avatarit aktual, por edhe adresa e përkohshme e një skedari lokal. Për imazhet nga domene të tjera, shërbimi i imazheve duhet të lejojë faqen aktuale t'i lexojë përmes CORS-it. Bëni klikim mbi ikonën e ngarkimit në të djathtë të parashikimit për të zgjedhur sërish një imazh JPG, PNG ose WebP.
- `onReady(ready)` është opsionale. Kur fillon ngarkimi ose ndërrimi i imazhit, përcaktoni `false`. Gjatë dekodimit të imazhit shfaqet [Load](https://webc.site/zh/ui/Load); `true` përcaktohet vetëm pasi matjet janë të pranueshme dhe parashikimi është vizatuar.
- `stage` shfaq imazhin origjinal dhe kornizën e prerjes, si dhe pranon fokusin nga tastiera. `canvas` shfaq parashikimin e prerjes.
- `file()` kthen asinkronisht një skedar PNG 512 × 512. Kur imazhi nuk është gati ende, kthen `null`. Komponenti përgjigjet vetëm për prerjen; ngarkimin e trajton pjesa që thërret funksionin.
- `unmount()` heq komponentin dhe çliron adresat e përkohshme të krijuara gjatë ndërrimit të imazheve. Adresat e përkohshme të përcaktuara duhet t'i çlirojë pjesa që thërret funksionin pas çmontimit.
