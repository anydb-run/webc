# Herêma birrînê li ser wêneya orîjînal hilbijêre

Li ser wêneya biçûk a jor bitikîne; bi pênc rêjeyên cuda dikare wêneya orîjînal biceribînî. Dema nimûne guherîne, çarçove vedigere navenda wêneyê. Bi îkona barkirinê ya jêr dikare wêneyeke herêmî hilbijêrî.

Wêneya orîjînal bi rêjeya xwe firehiya herêma birrînê tijî dike. Ger bilindahiya wêneyê ji 40% ya bilindahiya dergehê zêdetir be, dikare bi skrol were dîtin; li ser mobîlê jî dikare ji derveyî çarçoveyê jor û jêr bikişîn. Bişkojkên pêşdîtinê û barkirinê her tim li jêr herêma birrînê ne.

Çarçove bikişîne da ku cihê wê sererast bike; yek ji goşeyan bikişîne an bi du tiliyan mezinahiya wê sererast bike. Bi bitîkandina derveyî çarçove dikare were veguhestin wê derê. Li jêr pêşdîtina dema rastîn a avatara gogî heye; di dema derxistinê de her çar goşeyên çargoşe tên parastin.

## Pîvana herî kêm a birrînê

Parametreya çarem a `ImgCrop(dom, url, onReady?, min_size?)` dirêjahiya herî kêm a aliyê çarçoveya birrînê li ser wêneya orîjînal e; yekeya wê pîksel e û divê hejmareke tam a erênî were şandin. Bi awayê bingehîn, ev nirx li gorî avatara 128px ku li ekrana 2x tê nîşandan tê hesabkirin û dirêjahiya herî kêm 256 pîksel e. Heman pîvan li ser hemû amûran tê bikaranîn û nirxa şandî rasterast tê sepandin.

Mînakî, `ImgCrop(dom, url, undefined, 320)` daxwaz dike ku çarçove herî kêm 320 × 320 pîksel be. Ger aliyek ji wêneya orîjînal ji 320 pîkselan biçûktir be, navberê ragihandina guherandina wêneyekî din nîşan dide. Ger hewce be ku wêneya derxistî ya 512 × 512 bêyî mezinkirina wêneya orîjînal were çêkirin, `512` bişîne.

## Wêneyê biparêze

Bişkojka tomarkirinê di formê derve de ye. Dema bikarhêner li ser tomarkirinê bitikîne, aliyê gazîker bi rêya `file()` encama birrînê derdixe.

Piştî ku wêneya orîjînal tê fokuskirin, bi bişkojkên rêyê çarçoveyê bilivîne; bi girtina Shift dikare bi pîksel bi pîksel sererast bike. Bi bişkojka + çarçoveyê mezin bike û bi bişkojka − biçûk bike.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` dikare nîşana avatara heyî be, an jî nîşana demkî ya pelgeyeke herêmî. Ji bo wêneyên derveyî domainê, divê xizmeta wêneyan destûr bide ku rûpela heyî bi CORS wan bixwîne. Bi bitîkandina îkona barkirinê ya li aliyê rastê yê pêşdîtinê dikare wêneyeke JPG, PNG an WebP ji nû ve hilbijêre.
- `onReady(ready)` opsional e. Dema barkirin an guherandina wêneyê dest pê dike, `false` bişîne. Di dema dekodkirina wêneyê de [Load](https://webc.site/zh/ui/Load) tê nîşandan; tenê piştî ku pîvan guncaw bû û xêzkirina pêşdîtinê qediya, `true` tê şandin.
- `stage` wêneya orîjînal û çarçoveya hilbijartinê nîşan dide û fokusa klavyeyê werdigire. `canvas` pêşdîtina birrînê nîşan dide.
- `file()` bi awayê asînkron pelgeyeke PNG ya 512 × 512 vedigerîne. Dema wêne hîn amade nebûye, `null` vedigerîne. Komponent tenê berpirsiyariya birrînê digire; barkirinê aliyê gazîker bi dest dixe.
- `unmount()` komponenê radike û nîşanên demkî yên ji guherandina wêneya navxweyî têne çêkirin rizgar dike. Nîşanên demkî yên hatine şandin divê aliyê gazîker piştî rakirinê rizgar bike.
