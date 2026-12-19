# Valige kärpimisala algpildilt

Klõpsake ülal olevat pisipilti, et proovida kärpimist viie erineva kuvasuhtega algpildi järgi. Näite vahetamisel naaseb valikuraam pildi keskele. All oleva üleslaadimisikooniga saate valida kohaliku pildi.

Algpilt täidab proportsionaalselt kärpimisala laiuse. Kui pildi kõrgus ületab vaateakna kõrguse 40%, saab seda kerides vaadata; mobiilseadmes saab valikuraami väljast üles- või allapoole libistada. Eelvaate- ja üleslaadimisnupud asuvad alati kärpimisala all.

Libistage valikuraami, et muuta selle asukohta, või libistage mõnda nurka või kasutage kahe sõrmega suuruse muutmiseks. Klõpsates raami väljaspool, saate selle sinna viia. All kuvatakse reaalajas ringikujuline profiilipildi eelvaade; eksportimisel säilitatakse ruudu kõik neli nurka.

## Vähim kärpimismõõt

`ImgCrop(dom, url, onReady?, min_size?)` neljas parameeter määrab kärpimisraami vähima küljepikkuse algpildil. Ühik on pikslid ja väärtus peab olema positiivne täisarv. Vaikeväärtus arvutatakse 128-pikslise profiilipildi põhjal 2-kordse ekraani eraldusvõime korral, mistõttu on vähim küljepikkus 256 pikslit. Seadmetel kasutatakse sama standardit ja antud väärtus jõustub vahetult.

Näiteks `ImgCrop(dom, url, undefined, 320)` nõuab, et valikuraam oleks vähemalt 320 × 320 pikslit. Kui algpildi mõni külg on lühem kui 320 pikslit, kuvab liides teate, et tuleb valida uus pilt. Kui eksportitava 512 × 512 pildi puhul ei tohi algpilti suurendada, tuleb edastada väärtus `512`.

## Salvesta pilt

Salvestusnupp asub välisemal vormil. Kui kasutaja klõpsab salvestamist, saab kutsej pool saadud kärpitulemuse hiljem funktsiooni `file()` kaudu kätte.

Pärast algpildi fookusesse viimist saab valikuraami liikumiseks kasutada nooleklahve; Shift'i hoides saab seda peenreguleerida pikslipikkuse kaupa. Plussklahviga suurendatakse ja miinusklahviga vähendatakse valikuraami.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` võib olla nii praeguse profiilipildi aadress kui ka kohaliku faili ajutine aadress. Domäänivälise pildi puhul peab pilditeenus lubama käesoleval lehel sellele CORS-i kaudu juurde pääseda. Klõpsates eelvaate paremal küljel olevat üleslaadimisikooni, saab valida uuesti JPG-, PNG- või WebP-pildi.
- `onReady(ready)` on valikuline. Laadimise või pildi vahetamise alguses edastatakse väärtus `false`. Pildi dekodeerimise ajal kuvatakse [Load](https://webc.site/zh/ui/Load); väärtus `true` edastatakse alles siis, kui mõõtmed vastavad nõuetele ja eelvaade on joonistatud.
- `stage` kuvab algpildi ja valikuraami ning võtab vastu klaviatuuri fookuse. `canvas` kuvab kärpimise eelvaadet.
- `file()` tagastab asünkroonselt 512 × 512 pikslise PNG-faili. Kui pilt pole veel valmis, tagastatakse `null`. Komponent vastutab ainult kärpimise eest; üleslaadimise teostab kutsej pool.
- `unmount()` eemaldab komponendi ja vabastab pildi vahetamisest tekkinud sisemised ajutised aadressid. Kutsej pool edastatud ajutised aadressid tuleb pärast komponendi eemaldamist vabastada.
