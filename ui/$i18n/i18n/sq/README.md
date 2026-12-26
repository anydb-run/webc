# Ngarkoni fjalorin sipas nevojes; kur ndryshohet gjuha, komponenti perditesohet ne vend

Komponenti abonohet ne tekste me `$i18n`. Shume komponente ndajne gjuheen aktuale, ndersa faqet e te njejtes perburimi sinkronizohen me ane te `BroadcastChannel`. Kur nevojiten butona per zgjedhjen e gjuhes, perdoreni se bashku me [I18n](../../../I18n/i18n/zh/README.md).

## Ndryshimi i gjuhes

Faqet WebC dhe parashikimet e pavarura inicializohen automatikisht. Kur ndertoni vet aplikacionin, caktoni listen e gjuheve dhe gjuhen burimore perpara se te montoni komponentet. Nese parametri i tretë mungon, `init` e zbulon automatikisht gjuhen fillestare.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Kur aplikacioni mbyllet, thirrni fillimisht `un()` per te anuluar abonimin e vet, pastaj thirrni `unLang()` per te mbyllur kanalin nderfaqesh, per te pastruar memorine e perkohshme dhe per te ndaluar lidhjen me fjalin e fjalores. Pas inicializimit te perseritur, funksioni i vjeter i pastrimit nuk do ta mbylle instancen e re.
- `init(lang_li, source, initial?)`: cakton listen e gjuheve te disponueshme dhe gjuhen burimore; kur `initial` mungon, zbulohet automatikisht dhe kthehet nje funksion pastrimi. Thirrja pa parametra ndalon monitorimin, mbyll kanalin dhe zbraz memorine e perkohshme.
- `LANG` dhe `LANG_LI` perkatësisht perfaqesojne gjuhen aktuale dhe listen e gjuheve te disponueshme.
- `langDetect(lang_li, source, candidate?)` perputh me radhe gjuhen e specifikuar, ruajtjen vendore dhe preferencat e shfletuesit; ne fund kalon te gjuha burimore ose te elementi i pare i listes.
- `onLang(fn)` e therr `fn` menjehere kur gjuha ekziston tashme. Gjate cmontimit, thirrni `un()` qe kthehet.
- `setLang(code)` perditeson gjuhen aktuale dhe njofton abonentet. Caktimi i perseritur i se njejtes gjuhe nuk shkakton rifreskim.

## Tekstet e komponentit

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` duhet te perrpunohet nga kompjiluesi WebC. Parameteri i funksionit te kthimit perputhet me celesin e gjuhes burimore te komponentit ne `_.nt`. Gjate cmontimit, thirrni `un()`. Gjate ekzekutimit, shperfillni kerkesh te vjetra qe kthehen perpara ndryshimit te gjuhes ose pas cmontimit. Nese kerkesa aktuale deshton, ruani tekstin e shfaqur tashme, dergoni gabimin ne konsolen dhe fshini memorine e perkohshme te deshtuar. Gjuha mund te kerkohet perseri gjate ngarkimit te ardhshem. Komponentet e instaluar drejtperdrejt ose te importuar nga CDN-ja tashme jane kompiluar.

## Menyrat e ngarkimit

- Per te githes site, perdorni `setPacks(prefix, hash_li)`; rendi i `hash_li` duhet te perputhet me ate te listes se gjuheve. `setProdLoad(load)` regjistronte nje ngarkues te personalizuar; `load(code)` kthen nje Promise qe zgjidhet ne nje matrice dydimensionale me komponente te renditur sipas numrit, ndersa fjalete e cdo komponenti renditen sipas rendit te kompilimit. Rregjistrimi i perseritur zbraz githes memorine e perkohshme te paketeve te gjuhes se sitit.
- `langWait(code)` parangarkon paketen e gjuhes per te githes site. Aja lexon memorine e perkohshme sipas rezultatit te perputhjes se gjuhes dhe hedh nje gabim ne rast deshtimi te ngarkimit. Ne modalitetin e zhvillimit, importoni `devWait(comp_key, code)` nga `$i18n/dev.js` per te parangarkuar fjalin e fjalores se nje komponenti te vetem.
- `i18nReg(comp_id, apply)` abonohet ne fjalin e githes site; `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonohet ne fjalin e nje komponenti te paverur; `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonohet ne fjalin e demonstrimit ne internet. Te tria kthejne nje funksion pastrimi, ndersa `apply` merr nje matrice ose objekt me fjalite perkatëse te komponentit.
- `@webc.site/ui/$i18n/dev.js` eksporton gjithashtu `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` dhe `devWatch(path, refresh = i18nDevDrop)`. `devWatch` kthen nje funksion ndalimi qe mbyll automatikisht rreshjen e ngjajve kur faqja fshihet. Kodi burimor i komponenteve perdor ne menyre te unifikuar `$i18n`; kompjiluesi i zhvillimit zgjedh automatikisht hyrjen e zhvillimit, ndersa versioni i sharkuar dhe ai i CDN-se nuk permbajne logjike per perditesimin ne kohen reale.
