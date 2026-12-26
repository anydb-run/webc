# Letecký CAPTCHA Nebula

Podívejte se na oranžovou animovanou legendu na kartě s bílým pozadím, přetáhněte stíhačku dole a zamiřte na UFO se stejným vzorem, podržte palbu. Nepřetržité zásahy stejného UFO po dobu 300 ms odečtou jeden dílek. Po uvolnění, odjetí nebo změně cíle se neodečtená část lišty zdraví vrátí zpět. Při druhém odečtení zdraví si UFO náhodně vybere jedno ze zbývajících čtyř UFO a vymění si s ním pozici. Podle světlého okraje znovu zamiřte na původní vzor; po odečtení čtyř dílků ho zničíte. Kolo trvá 25 sekund. Lišta odpočtu přechází ze zelené do žluté, v posledních 5 sekundách zčervená a mírně bliká. Po zničení špatného cíle, neúspěšném ověření nebo vypršení času karta s bílým pozadím zobrazí “Ověření se nezdařilo”. Nové zadání se načte až po kliknutí na “Klikněte zde pro další kolo”.

- Na dotykové obrazovce lze dvěma prsty současně mířit a střílet. Na počítači přetahujte stíhačku myší a střílejte podržením F nebo tlačítka palby.
- Načtení zadání, dekódování legendy nebo čekání na odeslání nad 8 sekund přeruší aktuální operaci; nové zadání se načte až po kliknutí na opakování. Již odeslané operace se automaticky neodesílají znovu.
- Při ztrátě fokusu se zastaví vzorkování a vykreslování. Při čekání na aktivaci okna se zobrazí tlačítko pro spuštění, po opětovném získání fokusu se automaticky pokračuje. Odpočet běží dál; pokud již vypršel, po návratu na stránku zůstane na stránce opakování.
- Oranžová šipka ukazuje na 2D SVG legendu. 3D částicový vzor uvnitř létajícího talíře se začne z náhodného úhlu otáčet kolem svislé osy o celou otáčku a zobrazuje se ve smyčce. Hra se vykresluje pomocí [Captcha3d](../Captcha3d); při přepnutí jazyka se zachová aktuální úloha, pozice zamíření a průběh.

## Integrace

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` vrací `[id, hint, field]`. Identifikátor úlohy má 16 bajtů, legenda je SVG Blob a herní data jsou Uint8Array.
- `submit(id, commands, trace, signal)` vrací `[PASS]` nebo `[RETRY]`. Odpověď při selhání nepřináší novou úlohu. Síťové výjimky se vyhodí přímo.
- `commands` obsahuje jeden bajt na 50 ms. Trajektor má formát `[typ_vstupu, trvání_ms, vzorky]`; každý vzorek obsahuje milisekundy od odeslání, souřadnice X a Y vzhledem k plátnu a příznak přerušení. Ukazováky se na celé stránce evidují jen po dobu trvání aktuální úlohy, maximálně 63 vzorků. Nebyla-li přijata žádná pohybová událost, seznam vzorků je prázdný.
- Voláním `unmount()` se uvolní posluchači, animace, adresa legendy i nedokončené požadavky. Zavření dialogu vrací false, úspěšné dokončení vrací true.

Lokální demo volá Wasm ve Workeru, což je vhodné k vyzkoušení ovládání. Pro ověření na serveru použijte [Captcha.api](../Captcha.api).
