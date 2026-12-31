# Smernice za slog in nemoteno povezovanje

Na podlagi oblikovnih žetonov [Lg](../../../ui/Lg/), nemotenega platna [Bg](../../../ui/Bg/) in sistema gumbov [Btn](../../../ui/Btn/) ohranite preprosto ponovno uporabo slogov ter ne pišite gradientov in mer ročno večkrat.

## 1. Ponovna uporaba osnovnih slogovnih komponent in žetonov spremenljivk

- Za večkrat uporabljene barve, prehode in parametre postavitve prednostno uporabite osrednje spremenljivke, ki jih je `Lg` naenkrat opredelila v `:root` (z privzetimi vrednostmi za podporo neodvisnemu predogledu posamezne komponente); lokalne vizualne vrednosti, ki jih uporablja le ena komponenta, pa zapišite neposredno v komponentin `_.styl`:
  - Barvne ravni: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Poudarki in povratne informacije: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Površine in naslovi: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Postavitveni ritem: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Slogi gumbov se enotno uvažajo v JS z `import '../Btn/_.js'` in razredi se ponovno uporabljajo; prepovedano je prepisovati velikosti in ozadja gumbov v poslovnih komponentah ali v `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: običajni, glavni in opozorilni gumbi
  - `.BtnC`: krožni plavajoči orodni gumb velikosti `44x44px` (skupni za `Back`, `I18nBtn` in `SearchBtn`)
  - `.BtnIco`: vrstični ikonični gumb velikosti `32x32px` (samodejno `flex-shrink: 0` za preprečitev stiskanja in preloma)
- Raziskovalna ozadja strani ali posameznih komponent se enotno ponovno uporabljajo prek JS `import '../Bg/_.js'` z nemoteno svilnato mehko svetlobno platno; prepovedano je kopirati in prilepiti gradijenta ozadja.

## 2. Obseg in preprečevanje konfliktov imen razredov

- Vsi slogi se pišejo pod lastnim korenskim razredom komponente (npr. `.Card`, `.Tab`, `.Box`).
- Razredi notranjih podelementov komponente nikakor ne smejo imeti enakih imen kot korenski razredi drugih komponent, da se prepreči medsebojno vplivanje slogov pri združeni namestitvi:
  - Vsebinska ovojnica pojavnega okna `Box` uporablja `.BoxCard`, da se ne ujema z `.Card` komponente `Card`
  - Zavihkovna vrstica `Tab` uporablja `.TabNav`, da se ne ujema z `.Nav` komponente `Nav` (da se izogne dedovanju `pointer-events: none`)
  - Prikazni elementi `Scroll` uporabljajo `.Item`, da se ne ujema z `.Card`
- Prepovedano je uporabljati `@import` med komponentami v `_.styl` ali `demo/_.styl`; odvisni slogi se enotno samodejno vključujejo prek JS `import '../Other/_.js'`.

## 3. Podrobnosti nemotenega oblikovanja tekočega stekla

- Odpravite gnezdenje velikih belih polj: vsebino neposredno postavite na tekoče platno `Bg` in se izogibajte težkim belim panelom ter polnoširinskim belim zgornjim vrsticam.
- Spustni meniji uporabljajo prilagojeno stekleno plavajočo plast `.SelMenu` iz [Select](../../../ui/Select/), s čimer se izognemo neposrednemu prikazu izvornega brskalnikovega črnega menija `<select>`, ki bi motil vizualno kakovost.
- Podrobnosti za mobilne naprave in poravnavo:
  - V iskalnem pojavnem oknu naj bosta seznamna kontejner `.CardLi` in zgornje vnosno polje `.SearchHead` poravnana z ničelnim odmikom na levi in desni
  - Na mobilnih napravah naj bo iskalno pojavno okno poravnano navzgor, da se izogne virtualni tipkovnici; velikost pisave v vnosnem polju naj ne bo manjša od `16px`, da iOS ne poveča polja samodejno
  - Na ozkih zaslonih se mreža samodejno zloži v en stolpec, da velja `scrollWidth <= innerWidth`

## 4. Zahteve za pisanje v Stylusu, pisavah in virih

- V `.styl` običajnih komponent in mape `demo/` je prepovedano nastavljati `font-family`; spletno mesto enotno vgrajuje spletne spremenljive pisave prek polja `css:` v [site.nt](../../../site/site.nt) (privzeto se naložita brezserifna pisava `t` in monospacirana pisava `c` iz paketa pisav `18s`), [Bg](../../../ui/Bg/) pa prek `@layer base` enotno nastavi globalno pisavo, dedovanje pisav za obrazčne elemente ter orodno klaso za monospacirano pisavo `.Mono` (za monospacirani prikaz ali vnos se enotno doda klasa `Mono` ali uporabi `<code>`/`<pre>`).
- Pišite standardne CSS lastnosti brez ročnega dodajanja predpone `-webkit-`; za dolžinske enote v slogih uporabljajte izključno `px` (enote `rem`, `em`, `pt`, `cm` so prepovedane, razen odstotka `%` in enot prikaznega okna `dvh`/`vw`); vrednosti v piksilih po možnosti zaokrožite na cela števila. `bun i` samodejno namesti git `pre-commit` kljukico, ki ob oddaji samodejno preveri spremenjene datoteke `.styl`/`.css` in opozori na neskladne enote.
- V Stylus uporabljajte le osnovno zamik in spremenljivke; prepovedane so lastne funkcije in zapleteni mešalniki.
- Splošni chevron, potrditvena kljukica in krožna ikona brisanja so na voljo prek `Lg`; uporabite oziroma `var(--ico-chevron)`, `var(--ico-check)` in `var(--ico-clear)`. S CSS prilagodite smer, velikost in barvo. Chevron se privzeto obrne v desno; gumb Za in gumb Naprej morata podpirati postavitev od desne proti levi.
- Statične ikone shranite v `ui/<Comp>/svg/`, ikone posebej za demo v `demo/svg/`. Slogi datoteke sklicujejo prek `url('./svg/name.svg')`; za barvne ikone uporabite `background-image`, za ikone, ki spremljajo barvo besedila, pa `mask-image` in `background-color currentColor`. JS preklopi le razredne oznake ali dinamične geometrijske parametre.

## 5. Stisljanje in distribucija SVG

- Zagon `bun i` v tem skladišču samodejno namesti `pre-commit` kljukico. Ob oddaji SVGO stisne samo staged SVG datoteke in ohrani ID-je elementov ter ločene poti. Če ista datoteka vsebuje tudi nestagede spremembe, kljukica posodobi le staged območje. SVGO se ne izvede niti med razvojem, niti pri gradnji niti med delovanjem v brskalniku.
- SVG datoteke neposredno sklicujte brez ročnega Base64 kodiranja ali bežanja. Orodje za gradnjo vgrajene grafike kodira v besedilni Data URL, zbeži znake `#` v barvah in `%` v dimenzijah ter ohrani `#id` za imenom datoteke.
- `webc dl` ohrani SVG datoteke in relativne poti. `webc pub` grafike, ki jih uporablja le ena komponenta, vgradi v sloge te komponente. Ko več komponent sklicuje isto grafiko, se generira skupna `svg/<hash>.js`, ki jo uvozijo ustrezne komponente.
- Spletne strani privzeto vgrajajo SVG do 4 KiB, večje grafike pa ločeno izdajo. Ponavljajoče se vgrajene grafike se ponovno uporabljajo prek CSS spremenljivk. Odlokne aplikacije grafike spakirajo v `app.js`.
