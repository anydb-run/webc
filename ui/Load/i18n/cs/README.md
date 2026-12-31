# Čistě CSS animace načítání

Stačí samostatně importovat `Load` a zobrazí se kruhová animace načítání. Pokud je na stránce již importován `Lg`, bude přejata jeho barevná paleta a skleněné pozadí; barvu kruhu lze také nastavit pomocí `--c-load`. Komponenta se automaticky přizpůsobí systémovému nastavení omezujícímu dynamické efekty; nevyžaduje žádný běhový kód JS.

## Klíčové body integrace

Umístěte uzel `Load` do oblasti, která čeká na odpověď. Při zahájení požadavku nastavte kontejneru `aria-busy`, po dokončení indikátor odeberte a tento stav zrušte. Uvnitř tlačítka použijte `Load Sm` a zároveň nastavte nativní `disabled`; kdy bude tlačítko obnovené, určuje volající kód.

## Příklady použití

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Popis stylových tříd

- `.Load`: výchozí kruhový indikátor načítání o velikosti `24x24px`
- `.Load.Sm`: kompaktní indikátor o velikosti `16x16px` vhodný pro inline použití nebo tlačítka
- `.Load.Big`: výrazný indikátor načítání o velikosti `36x36px`
- `.LoadBox` zobrazí animaci načítání vycentrovanou v obsahové oblasti; výchozí minimální výška je `120px`.
- `.LoadBox.LoadFloat` zobrazí animaci načítání uprostřed zorného pole; je vhodná pro fázi, kdy kód modálního okna ještě nebyl stažen a na stránce zatím neexistuje kontejner pro jeho zobrazení. Neblokuje kliknutí.
