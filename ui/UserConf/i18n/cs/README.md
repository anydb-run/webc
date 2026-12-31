# Nastavení účtu lze libovolně kombinovat

Pomocí `init(load)` vytvoříte stránku nastavení a pole přidáváte pomocí `push` v pořadí, v jakém mají být zobrazena. Každá instance má nezávislé nastavení; pole, která nebyla přidána, se nezobrazí. Minimální konfigurace vyžaduje pouze jedno pole.

```js
const settings = init(load).push(nameField(rename))
```

Při otevření stránky nastavení se nejprve zobrazí `Load` a po načtení dat přechází na přehled. Nabídku a potvrzovací dialog pro smazání se načítají až při otevření seznamu kontaktů; během načítání se zobrazuje `Load`. Součásti pro zadání telefonního čísla, ověřovacího kódu, hesla nebo oříznutí obrázku se načítají až při přechodu na stránku úprav. Během čekání lze vrátit zpět a později doručené výsledky nepřepíší aktuální stránku.

Přepínač „Mám již avatar" v ukázce slouží k porovnání dvou způsobů vstupu: nahrání a oříznutí. Po vypnutí a opětovném zapnutí se obnoví naposledy uložený avatar. Přepínač ovlivňuje pouze ukázku; při integraci závisí stav zobrazení na adrese avataru uvedeného v datech.

## Kombinace polí

`push(...field_li)` vrací stejnou funkci pro připojení, takže lze použít řetězení. Při přidávání polí během otevření stránky se stávající vstupy a odpočet ověřovacího kódu zachovají.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` je `init` komponenty [Auth](https://webc.site/zh/ui/Auth). Lze také přímo zavolat `const unmount = settings(dom, uid, onSaved, onBack)`. Pokud je předán `onBack`, na domovské stránce se zobrazí tlačítko zpět. Po úspěšném uložení se volá volitelný `onSaved`, který externímu systému oznámí, že má obnovit seznam účtů. Při opuštění stránky zavolejte `unmount()`.

## Způsoby úprav

- Když avatar není nastaven, zobrazí se nápis „Avatar". Klepnutím na text nebo pero lze přímo vybrat obrázek. Pokud již avatar existuje, klepnutí na obrázek nebo pero otevře [ImgCrop](https://webc.site/zh/ui/ImgCrop), kde lze avatar znovu oříznout nebo vyměnit. Avatar se aktualizuje až po uložení.
- Uživatelské jméno se upravuje přímo na místě pomocí [InlineEdit](https://webc.site/zh/ui/InlineEdit). Pro uložení stiskněte Enter, pro zrušení Esc.
- Heslo a kontaktní údaje se upravují na samostatných stránkách. Při návratu se neodeslaný obsah zahodí. Domovská stránka nastavení zobrazuje pouze hlavní e-mailovou adresu a hlavní telefonní číslo.

## Načítání dat

`load(uid, signal)` vrací `[uživatelské jméno, seznam e-mailů, seznam telefonních čísel, adresa avataru, zda je nastaveno heslo]`. Každý kontaktní údaj má tvar `[hodnota, zda je hlavní]`. Pro každý typ kontaktního údaje existuje právě jedna hlavní položka; prázdný seznam se zapisuje jako `[]` a absence avataru jako prázdný řetězec. Heslo se nevrací.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` je ID uživatele řádku, pro který byla stránka nastavení otevřena, a může se lišit od aktuálního účtu. Server má podle tohoto ID ověřit přihlášení i oprávnění k provádění operací. Při selhání načítání lze pokus zopakovat; po opuštění stránky nastavení se načítání zruší a později doručené výsledky se ignorují.

## Ukládání dat

Zpětné volání může přímo vrátit výsledek nebo Promise. S výjimkou nahrávání a odesílání ověřovacího kódu vrací úspěšné uložení `1`, zamítnutí `0` a chyby požadavku se přímo vyvolají. Při selhání se zadané hodnoty zachovají. Během ukládání není povolen opakovaný odesíl. Po vrácení nebo zavření dialogu se již odeslané operace dokončí; po úspěchu se externí systém stále upozorní na potřebu obnovit data.

- `rename(uid, name)` uloží uživatelské jméno s odstraněnými mezerami na začátku a konci. Odpovídá zobrazovanému jménu v seznamu účtů.
- `upload(uid, file)` přijme oříznutý soubor PNG o rozměru 512 × 512. V případě úspěchu vrátí zobrazitelnou adresu avataru, při selhání prázdný řetězec. Pro vlastní zobrazení avataru lze použít `avatarField(upload, renderAvatar)`, přičemž `renderAvatar(dom, url)` vrací funkci pro odinstalování. Adresa avataru musí být čitelná pro kreslicí plátno. Pokud je zobrazovaná hodnota identifikátorem zdroje, lze předat třetí parametr `source(value, container)`, který vrátí adresu obrázku použitelnou pro načtení.
- Čtvrtý parametr `avatarField(upload, renderAvatar, source, min_size)` určuje minimální délku strany na původním obrázku, která musí při oříznutí zůstat zachována. Výchozí nastavení zobrazuje obrázek ve dvojím měřítku a ponechá 256 pixelů. Při selhání dekódování obrázku nebo nedostatečné velikosti nelze uložit. Při použití výchozího vykreslení lze zapsat `avatarField(upload, undefined, undefined, 320)`.
- `changePassword(uid, current, next)` změní heslo. Při prvním nastavení je `current` prázdný řetězec. Rozhraní dvakrát ověří nové heslo a server ověří současné i nové heslo.

## Více e-mailových adres a telefonních čísel

Oba typy kontaktních údajů používají stejný soubor operací. Při prvním klepnutí na pero se údaj přímo přidá. Pokud již záznam existuje, klepnutí na pero otevře správcovský seznam, kde lze tlačítkem plus v dolní části přidat další záznamy. Každý záznam lze upravovat. V nabídce ostatních položek lze nastavit hlavní položku nebo potvrdit odstranění. Chcete-li odstranit hlavní položku, musíte nejprve nastavit jinou jako hlavní.

- `send(uid, value, signal)` odešle ověřovací kód na novou e-mailovou adresu nebo telefonní číslo a vrátí počet sekund čekání před dalším odesláním. Při selhání se vyvolá výjimka. Při zrušení úprav se odesílání přeruší. Telefonní čísla obsahují mezinárodní předvolbu, například `+8613900000000`.
- `save(uid, previous, value, code)` ověří a přidá nebo nahradí kontaktní údaj. Při přidání je `previous` prázdný řetězec a první položka se automaticky stane hlavní. Při nahrazení se původní stav hlavní položky zachová.
- `primary(uid, value)` nastaví uvedenou hodnotu jako jedinou hlavní položku daného typu. Původní hlavní položka zůstane jako běžná položka.
- `remove(uid, value)` odstraní nehlavní položku.

## Rozšíření

`settings.push(customField)` přidá vlastní komponentu. `customField(dom, uid, profile, onSaved, open)` obdrží upevňovací uzel, ID uživatele, aktuální data, zpětné volání pro obnovení a funkci pro otevření podstránky. Komponenta může kombinovat [EditRow](https://webc.site/zh/ui/EditRow); po úspěšném uložení zavole `onSaved?.()` a vraťte funkci pro odinstalování, která uvolní její posluchače a prostředky.

`open(view)` otevře podstránku. `view(body, setTitle, back)` upevní obsah do `body`, `setTitle(text)` aktualizuje název a vrací funkci pro odinstalování. Po úspěšném uložení nebo zrušení se zavolá `back()`. U víceúrovňových stránek lze pomocí `open(view, previous)` určit, jak znovu vytvořit předchozí stránku; vynecháním parametru se vrátí na domovskou stránku nastavení.
