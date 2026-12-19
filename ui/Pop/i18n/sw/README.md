# Kijenzi nururi cha vidokezo vya mabonge yanayoelea katika hali ya kioo

Buruburu ya taarifa inaweza kuwekwa juu, chini, kushoto, au kulia ya kipengele kichoingiza. Inaonekana kipanya kinapopitishwa juu yake au kipengele kinapopata utulizi wa kibodi; inafichwa kipanya kibonyeze na kushuka tu. Ili kudumisha buruburu kuonekana au kuingiliana na maudhai yake, chama `setOpen(true)`; baada ya matumizi, chama `setOpen(false)` ili kuondoa ulazimishaji.

## Nukta za muunganiko

Huhitaji vitendaji viwili vya urendishaji, kimoja kutengeneza eneo la kuanzisha na kingine kutengeneza maudhui ya buruburu. Vyote vinaweza kurudisha kitendaji cha usafishaji. Unapotumia udhibiti wa mkono, tumia `setOpen(true, cls)` kufungua na kuambatisha mitindo ya hali, `setOpen(false)` kufunga, na `unmount()` kutoa maeneo mawili.

## Mfano wa matumizi

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi mwenyeji ya kuunganisha kijenzi
- `triggerRender(trig)`: huunganisha maudhui ya eneo la kuzindua na inaweza kurudisha utendaji wa sifisho
- `popRender(tip)`: huunganisha maudhui ya bonge na inaweza kurudisha utendaji wa sifisho
- `pos`: Mwelekeo wa kutokea, unashikilia `'top'`, `'bottom'`, `'left'`, `'right'`, na chaguo-msingi ni `'top'`. Unapotumia `'start'` au `'end'`, buruburu hubadilisha upande kiotomatiki kulingana na mwelekeo wa uandishi wa ukurasa.
- `cls`: jina la ziada la kategoria linaloongezwa kwenye nodi mkuu
- Hurudisha `[setOpen, unmount]`: `setOpen(open, extra_cls)` hutumiwa kufungua au kufunga kwa kudhibitiwa na kuongeza kategoria za hali (kama `'Done'`), huku `unmount()` ikitumiwa kuondoa na kufanya sifisho
