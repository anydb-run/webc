# Nabídka externích odkazů v horní liště

Umístěte platformu pro správu kódu, sociální účty nebo jiné externí odkazy do jednoho tlačítka. Každý odkaz se otevírá v nové kartě a adresu lze také zkopírovat prostřednictvím pravého tlačítka prohlížeče.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` zobrazuje odkazy v zadaném pořadí. Každá položka má tvar `[klíč, adresa]`. Uvádějte důvěryhodné adresy HTTP nebo HTTPS.
- Prázdný seznam tlačítko nezobrazí. Pokud je pouze jedna položka, kliknutí na ikonu přímo otevře odkaz. Při více položkách kliknutím na tlačítko nebo stisknutím šipek nahoru a dolů otevřete nabídku, pomocí šipek vyberte položku a stisknutím Enter ji otevřete. Stisknutím Esc nabídku skryjete a vrátíte zaměření na tlačítko.
- `github` a `atomgit` mají vestavěné ikony a názvy platforem. U ostatních klíčů se standardně zobrazuje ikona řetízku a název klíče. Název klíče je zároveň názvem třídy CSS odkazu; pomocí `:is(.LinkMenu.bsky, .LinkMenu .bsky)` můžete nastavit `--link-icon: url('./svg/bsky.svg')`.
- Přes zpětné volání `$i18n` můžete zavolat `init(název nabídky, seznam názvů odkazů)` a aktualizovat názvy v původním pořadí, přičemž se zachová zaměření. Pokud seznam názvů vynecháte, použijí se výchozí názvy. Při jediném odkazu se jako název tlačítka použije první položka seznamu.
- `unmount()` skryje nabídku a odstraní uzly i posluchače. Lze ji volat opakovaně.
