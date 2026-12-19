# Počkejte na potvrzení uživatele před provedením operace

Vhodné pro operace vyžadující opětovné potvrzení, například obnovení tokenu nebo odstranění záznamu. Kliknutím na potvrzení vrátí `true`, zatímco zrušení, stisknutí klávesy Esc, kliknutí na překryv nebo tlačítko zavření dole vrátí `false`. Po zavření dialogu a obnovení původního zaměření rozhodne volající část, zda žádost odešle.

```js
if (await Confirm('Obnovit token?')) await refresh()
```

## Pojmenujte tlačítka podle operace

```js
const accepted = await Confirm(
  'Odstranit token?',
  'Po odstranění nelze obnovit, související aplikace ztratí přístupová oprávnění.',
  'Odstranit token'
  'Ponechat'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` vrací `Promise<boolean>`. Název je povinný, popis je výchoze skrytý a tlačítka mají výchozí texty „Potvrdit" a „Zrušit".
- Veškerý text se zobrazuje jako čistý text. Při otevření je zaměření na tlačítku Zrušit; tlačítka lze přepínat klávesou Tab a aktuální operaci provést klávesou Enter nebo mezerou.
- Každé volání čeká nezávisle. Při překryvném otevření klávesa Esc zruší pouze nejvyšší vrstvu.

## Aktualizujte texty a předčasně uzavřete dialog

```js
const [result, init, close] = confirmOpen('Odstranit token?')
init('Odstranit token?', 'Po odstranění nelze obnovit.', 'Odstranit', 'Ponechat')
```

- V zpětném volání `$i18n` na stránce zavolejte `init(title, detail?, accept?, cancel?)` a texty aktualizujte na místě se zachováním zaměření. Výchozí texty tlačítek se aktualizují podle jazyka.
- Při odinstalaci stránky zavolejte `close()`, čímž se zruší pouze aktuální potvrzení; opakované volání nemá žádný účinek. Hodnota `await result` je stejná jako u `await Confirm(...)`.
- Při vlastním rozložení [Box](https://webc.site/zh/ui/Box) vrací `confirmMount(card, done)` hodnotu `[init, unmount]`. Kliknutí na tlačítko vyvolá `done(true)` nebo `done(false)` a uzavření i odinstalaci spravuje nadřazená vrstva.
