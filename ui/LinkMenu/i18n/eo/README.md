# Supraĵa eksterliga menuo

Metu kodogastigajn platformojn, sociajn kontojn aŭ aliajn eksterligojn en la sama butono. Ĉiu ligo malfermiĝas en nova fenujo, kaj oni ankaŭ povas kopii la adreson per la dekstra-musa menuo de la retumilo.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` montras la ligojn laŭ la transdonita sinsekvo. Ĉiu elemento estas `[klavnomo, adreso]`; bonvolu transdoni fidindajn HTTP- aŭ HTTPS-adresojn.
- Malplena listo ne montras la butonon. Se estas nur unu ligo, klako sur la ikono rekte malfermas ĝin. Se estas pluraj, klaku la butonon aŭ premu la supran/malsupran direkttastojn por vastigi la menuon, poste elektu per la direkttastoj kaj malfermu per Enigo. Premu Esc por fermi la menuon kaj redoni la fokuson al la butono.
- `github` kaj `atomgit` havas proprajn ikonojn kaj platformnomojn. Por aliaj klavoj, defaŭlte montriĝas ĉenliga ikono kaj la klavnomo. La klavnomo ankaŭ estas la CSS-klasnomo de la ligo; per `:is(.LinkMenu.bsky, .LinkMenu .bsky)` oni povas difini `--link-icon: url('./svg/bsky.svg')`.
- En la `$i18n`-revenfunkcio oni povas voki `init(menuo, listo_de_ligonomoj)` por ĝisdatigi la nomojn laŭ la origina sinsekvo kaj konservi la fokuson. Se la listo de nomoj estas preterlasita, oni uzas la defaŭltajn nomojn. Por unu sola ligo, la unua elemento de la listo estas uzata kiel la nomo de la butono.
- `unmount()` fermas la menuon kaj forigas la nodojn kaj aŭskultilojn; ĝi povas esti plurfoje vokata.
