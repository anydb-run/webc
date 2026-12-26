# Zunanje povezave v zgornji vrstici

Platforme za gostovanje kode, družbena omrežja ali druge zunanje povezave združite v eno samo gumb. Vsaka povezava se odpre v novem zavihku, naslov pa lahko kopirate tudi z desnim klikom v brskalniku.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` prikaže povezave v vnesenem vrstnem redu. Vsaka povezava je podana kot `[ključ, naslov]`; uporabite zaupanja vredne naslove HTTP ali HTTPS.
- Če je seznam prazen, gumb ni prikazan. Če je na seznamu samo ena povezava, klik ikone neposredno odpre povezavo. Če jih je več, kliknite gumb ali pritisnite puščici gor/dol, da razprete meni, nato z puščicami izberite povezavo in jo odprite z Enterjem. Z Esc meni skrijete in fokus vrnete na gumb.
- `github` in `atomgit` imata vgrajeni ikoni ter imeni platform. Za druge ključe se privzeto prikažeta ikona verige in ključ. Ključ je tudi CSS-razred povezave, zato lahko z `:is(.LinkMenu.bsky, .LinkMenu .bsky)` nastavite `--link-icon: url('./svg/bsky.svg')`.
- V povratni klicu `$i18n` lahko pokličete `init(ime_menija, seznam_imen_povezav)` in v prvotnem vrstnem redu posodobite imena, pri čemer se fokus ohrani. Če seznam imen izpustite, se uporabijo privzeta imena. Pri eni sami povezavi se kot ime gumba uporabi prvi element seznama.
- `unmount()` skrije meni ter odstrani vozlišče in poslušalce dogodkov; funkcijo je mogoče klicati večkrat.
