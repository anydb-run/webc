# Elektu la kroĉan areon sur la originala bildo

Klaku la supran etbildon por provkroĉi la originalan bildon per kvin diversaj proporcioj. Kiam vi ŝanĝas la ekzemplon, la elektila kadro revenas al la centro de la bildo. Per la suprenŝuta ikono sube oni povas elekti lokan bildon.

La originala bildo ampleksas la tutan larĝon de la kroĉa areo laŭproporcie. Se la alteco de la bildo superas 40% de la alteco de la vidkampo, oni povas ruliĝi por ĝin rigardi; sur poŝtelefono oni povas gliti supren aŭ malsupren ekster la elektila kadro. La butonoj por antaŭrigardo kaj suprenŝuto ĉiam troviĝas sub la kroĉa areo.

Tiru la elektilan kadron por ĝustigi ĝian pozicion, aŭ tiru iun ajn angulon aŭ uzu du fingrojn por ĝustigi ĝian grandecon. Klakante ekster la kadron, oni povas movi ĝin al tiu loko. Sube rekte antaŭrigardiĝas ronda profilbildo; dum eksportado konserviĝas ĉiuj kvar anguloj de la kvadrato.

## Minimuma kroĉa grandeco

La kvara parametro de `ImgCrop(dom, url, onReady?, min_size?)` estas la minimuma flankolongo de la kroĉa kadro sur la originala bildo, mezurata en pikseloj kaj transdonata kiel pozitiva entjero. La defaŭlta valoro estas kalkulita surbaze de profilbildo de 128px montrata sur duoble rezolucia ekrano, do la minimuma flankolongo estas 256 pikseloj. La sama normo validas por diversaj aparatoj, kaj la transdonita valoro efikas rekte.

Ekzemple, `ImgCrop(dom, url, undefined, 320)` postulas, ke la elektila kadro havu almenaŭ 320 × 320 pikselojn. Se iu flanko de la originala bildo estas pli mallonga ol 320 pikseloj, la interfaco petos elekti alian bildon. Se neceszas certigi, ke la eksportata bildo de 512 × 512 pikseloj ne pligrandigu la originalon, transdonu `512`.

## Konservu la bildon

La konservobutono troviĝas en la ekstera formularo. Kiam la uzanto klakas konservi, la vokanto povas elpreni la kroĉan rezulton per `file()`.

Post fokuso sur la originala bildo, uzu la direktilojn por movi la elektilan kadron; tenante Shift-on, oni povas ĝustigi ĝin po unu pikselo. Uzante la plusan klavon oni pligrandigas la kadron, kaj per la minusa klavo oni malgrandigas ĝin.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` povas esti la adreso de la nuna profilbildo aŭ provizora adreso de loka dosiero. Por bildoj de aliaj domajnoj, la bildservo devas permesi al la nuna paĝo aliri ilin per CORS. Klakante la suprenŝutan ikonon dekstre de la antaŭrigardo, oni povas reelekti bildon en formato JPG, PNG aŭ WebP.
- `onReady(ready)` estas opcia. Transdonu `false` kiam komenciĝas la ŝargado aŭ bildŝanĝo. Dum la bildmalkodado montriĝas [Load](https://webc.site/zh/ui/Load); `true` estas transdonata nur post kiam la grandeco estas konvena kaj la antaŭrigardo estas desegnita.
- `stage` montras la originalan bildon kaj la elektilan kadron, kaj ricevas la klavaran fokuson. `canvas` montras la kroĉan antaŭrigardon.
- `file()` asinkrone redonas PNG-dosieron de 512 × 512 pikseloj. Se la bildo ankoraŭ ne estas preta, ĝi redonas `null`. La komponanto respondecas nur pri la kroĉado; la suprenŝuton traktas la vokanto.
- `unmount()` forigas la komponanton kaj liberigas la provizorajn adresojn generitajn dum internaj bildŝanĝoj. La provizorajn adresojn transdonitajn de la vokanto tiu lasta devas liberigi post la malmuntado.
