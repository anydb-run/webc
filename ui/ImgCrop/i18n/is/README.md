# Veldu skurðarsvæði á upprunamyndinni

Smelltu á smámyndina efst til að prófa skurð á upprunamynd með fimm mismunandi hliðarlutföllum. Þegar dæmi er skipt snýst skurðarboxið aftur í miðju myndarinnar. Með upphleðslutáknið neðst má velja staðbundna mynd.

Upprunamyndin fyllir breidd skurðarsvæðisins samkvæmt hliðarlutfalli sínu. Ef hæð myndarinnar er meiri en 40% af hæð vistsins má fletta til að skoða hana; á farsíma má fletta upp og niður utan skurðarboxsins. Forskoðunar- og upphleðsluhnapparnir staðsetjast alltaf fyrir neðan skurðarsvæðið.

Dregðu skurðarboxið til að stilla staðsetningu þess og dregðu í hvaða horn sem er eða notaðu tvo fingur til að stilla stærð. Smelltu utan boxsins til að færa það á þann stað. Neðst er hringlaga prófílmynd sýnd í rauntíma og við útflutning eru öll fjögur horn ferningsins varðveitt.

## Minnsta skurstærð

Fjórði stillingunni í `ImgCrop(dom, url, onReady?, min_size?)` er minnsta hliðarlengd skurðarboxsins á upprunamyndinni, mæld í pixlum, og skal vera jákvæð heiltala. Sjálfgefið er reiknað út frá því að 128px prófílmynd sé sýnd á tvöföldum skjá og minnsta hliðarlengdin 256 pixlar. Sama staðall gildir á öllum tækjum og innsent gildi tekur gildi beint.

Til dæmis krefst `ImgCrop(dom, url, undefined, 320)` þess að skurðarboxið sé að minnsta kosti 320 × 320 pixlar. Ef einhver hlið upprunamyndarinnar er styttri en 320 pixlar birtist tilkynning í viðmótinu um að velja aðra mynd. Ef tryggja þarf að útflutt 512 × 512 myndin stækki ekki upprunamyndina skal senda inn `512`.

## Vista mynd

Vistunhnappurinn er í ytri eyðublaðinu. Þegar notandi smellir á vista sækir kalliðan í gegnum `file()` skurðarútkomuna.

Eftir að upprunamyndin hefur fengið fókus er hægt að færa skurðarboxið með stefnulyklunum. Með því að halda Shift niðri er hægt að stilla það pixil fyrir pixil. Notaðu plúslykil til að stækka skurðarboxið og mínuslykil til að minnka það.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` getur verið núverandi prófílmyndarvist eða bráðabirgðaaðgangur að staðbundinni skrá. Myndir frá öðrum lénum þurfa að leyfa núverandi síðu að lesa þær með CORS. Með því að smella á upphleðslutáknið hægra megin við forskoðunina má velja JPG-, PNG- eða WebP-mynd á ný.
- `onReady(ready)` er valfrjálst. Sendu inn `false` þegar hleðsla eða myndaskipti hefst. Á meðan myndin er afkóðuð er [Load](https://webc.site/zh/ui/Load) sýnt. `true` er sent aðeins þegar stærðin uppfyllir kröfur og forskoðunin hefur verið teiknuð.
- `stage` sýnir upprunamyndina og skurðarboxið og tekur við lyklaborðsfókusi. `canvas` sýnir skurðarforskoðun.
- `file()` skilar 512 × 512 PNG-skrá ósamhliða. Ef myndin er ekki tilbúin skilar hún `null`. Íhlutinn sér aðeins um skurðinn; upphleðslan er ábyrgð kallarans.
- `unmount()` fjarlægir íhlutinn og losar bráðabirgðaaðgangana sem myndast við myndaskipti innan hans. Bráðabirgðaaðgangurinn sem sendur var inn skal losaður af kallandanum eftir að íhluturinn hefur verið fjarlægður.
