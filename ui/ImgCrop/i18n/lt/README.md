# Pasirinkti apkarpymo sritį originalioje nuotraukoje

Spustelėkite viršuje esantį miniatiūrą – galima išbandyti penkis skirtingus originalios nuotraukos proporcijų variantus. Pakeitus pavyzdį, pasirinkimo rėmelis grįžta į nuotraukos centrą. Apačioje esančia įkėlimo piktograma galima pasirinkti vietinę nuotrauką.

Originali nuotrauka proporcingai užpildo apkarpymo srities plotį. Jei nuotraukos aukštis viršija 40% peržiūros srities aukščio, ją galima peržiūrėti slenkant; mobiliajame įrenginyje galima braukti aukštyn arba žemyn už pasirinkimo rėmelio ribų. Peržiūros ir įkėlimo mygtukai visada rodomi po apkarpymo sritimi.

Vilkdami pasirinkimo rėmelį, galite jį perkelti; dydį keiskite vilkdami bet kurį kampą arba dviem pirštais. Spustelėję už rėmelio ribų, galite jį perkelti į tą vietą. Apačioje realiuoju laiku peržiūrimas apvalus profilio paveikslėlis; eksportuojant išsaugomi visi keturi kvadrato kampai.

## Mažiausias apkarpymo dydis

`ImgCrop(dom, url, onReady?, min_size?)` ketvirtasis parametras nurodo mažiausią apkarpymo rėmelio kraštinės ilgį originalioje nuotraukoje pikseliais; nurodykite teigiamą sveikąjį skaičių. Numatytasis dydis apskaičiuojamas pagal 128px profilio paveikslėlį dvigubo tankio ekrane, todėl mažiausia kraštinė – 256 pikseliai. Visi įrenginiai taiko tą patį standartą, o nurodyta vertė įsigalioja iš karto.

Pavyzdžiui, `ImgCrop(dom, url, undefined, 320)` reikalauja, kad pasirinkimo rėmelis būtų bent 320 × 320 pikselių. Jei bet kuri originalios nuotraukos kraštinė trumpesnė už 320 pikselių, sąsaja patiksins, kad reikia pasirinkti kitą nuotrauką. Jei reikia užtikrinti, kad eksportuojamas 512 × 512 pikselių vaizdas neperdidintų originalios nuotraukos, nurodykite `512`.

## Išsaugoti nuotrauką

Išsaugojimo mygtukas yra išorinėje formoje. Vartotojui paspaudus išsaugojimo mygtuką, komponento naudotojas per `file()` gauna apkarpyto vaizdo rezultatą.

Susikoncentravę į originalią nuotrauką, krypties klavišais galite perkelti pasirinkimo rėmelį, o paspaudę ir laikydami Shift – jį tiksliai reguliuoti po vieną pikselį. Pluso klavišu rėmelį galima padidinti, minuso klavišu – sumažinti.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` gali būti dabartinio profilio paveikslėlio adresas arba laikinas vietinio failo adresas. Kito domeno nuotraukoms reikia, kad nuotraukų paslauga leistų dabartiniam puslapiui jas perskaityti per CORS. Spustelėję įkėlimo piktogramą dešinėje nuo peržiūros, galite iš naujo pasirinkti JPG, PNG arba WebP nuotrauką.
- `onReady(ready)` yra neprivalomas. Pradėjus krovimą arba pakeitus nuotrauką, perduodama `false`. Kol nuotrauka dekoduojama, rodomas [Load](https://webc.site/zh/ui/Load); `true` perduodama tik tada, kai nuotraukos matmenys atitinka reikalavimus ir peržiūra jau nupiešta.
- `stage` rodo originalią nuotrauką ir pasirinkimo rėmelį bei priima klaviatūros fokusą. `canvas` rodo apkarpyto vaizdo peržiūrą.
- `file()` asinchroniškai grąžina 512 × 512 pikselių PNG failą. Kol nuotrauka dar nepasirengusi, grąžinamas `null`. Komponentas atsako tik už apkarpymą; įkėlimą tvarko komponento naudotojas.
- `unmount()` pašalina komponentą ir atlaisvina laikinus adresus, sukurtus keičiant nuotrauką. Laikinus adresus, perduotus kaip parametrus, po komponento pašalinimo turi atlaisvinti komponento naudotojas.
