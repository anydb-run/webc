# Čítanie Markdownu v vyskakovacom okne

Spustite `webc add BoxMd` na zobrazenie používateľských dohôd, dokumentácie pomoci a informačných stránok. Pri volaní prejdite adresu Markdownového súboru.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` opätovne využíva [Box](https://webc.site/zh/ui/Box) a [Md](https://webc.site/zh/ui/Md). Predvolene sa pripája k koreňovému uzlu stránky; po zatvorení sa obnoví pôvodné zameranie. `await BoxMd(url)` vráti `false`. Vyskakovacie okno slúži iba na čítanie a jeho zatvorenie neodosiela záznam o súhlase.

- Komponent posiela požiadavku `GET` na adresu dokumentu. Ak server úspešne odpovie, priamo vráti text Markdownu. Komponent načíta hlavný obsah pomocou `Response.text()`. V prípade sieťovej chyby alebo odpovede s kódom iným než 2xx sa zobrazí tlačidlo na opakovanie.
- `$LANG` v adrese sa nahradí aktuálnym jazykom, napríklad `/legal/zh/terms.md`. Pri prepnutí jazyka vo vyskakovacom okne sa obsah znova načíta a predchádzajúca požiadavka sa zruší.
- Prvý riadok dokumentu s nadpisom úrovne 1 sa zobrazí nad hlavným obsahom. Relatívne odkazy a obrázky sa vyhodnocujú vzhľadom na adresár dokumentu.
- Vyskakovacie okno zaberá najviac 76 % výšky viewportu, oblasť posúvania hlavného obsahu najviac 68 %. Krátke dokumenty sa zmenšia podľa obsahu, dlhé sa posúvajú prostredníctvom virtuálneho posúvača komponentu [Scroll](https://webc.site/zh/ui/Scroll), ktorý podporuje ťahanie, rolovacie koleso aj dotykové ovládanie.
- Pri otvorení vyskakovacieho okna sa okamžite zobrazí [Load](https://webc.site/zh/ui/Load), súčasne sa vyžiada dokument a podľa potreby sa načítajú komponenty vykresľovania a posúvania. V prípade zlyhania načítania možno operáciu zopakovať. Stlačením `Esc` sa zatvorí iba najvrchnejšie vyskakovacie okno. Ak je potrebné okno zatvoriť manuálne, použite menovaný export `mdDialog(url, dom?)`, ktorý vráti `[result, close]`. Volaním `close()` vyskakovacie okno zatvoríte; `await result` čaká na jeho ukončenie.
