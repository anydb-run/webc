# Připojení ověřovacích kódů k požadavkům hix

Rustové backendové prostředí [hix](https://crates.io/crates/hix) zpracovává požadavky na ověřovací kódy pomocí [hix_captcha](https://crates.io/crates/hix_captcha), otázky generuje a ověřuje prostřednictvím [captcha_verify](https://crates.io/crates/captcha_verify). Na front-endu spusťte `webc add Captcha.hix`, což současně nainstaluje komponentu ověřovacího kódu i síťové závislosti.

## Lokální ukázka

V adresáři `demo` úložiště Hix spusťte `./build.sh`, poté `PORT=18762 ./target/debug/hix_demo`. Interaktivní ukázka na této stránce získává skutečné otázky přes `POST /captcha` a zobrazuje rozměry obrázku otázky i velikost formátu WebP. Po doplnění všech bodů se zavolá `todo.verify` a ověření provede Rust. Při chybné odpovědi se zobrazí nová otázka, data úlohy zůstávají beze změny.

Pokud si chcete ukázku vyzkoušet pouze v prohlížeči, otevřete offline ukázku [Captcha](https://webc.site/zh/ui/Captcha).

## Výchozí nastavení pro celý web

Po spuštění `webc add api` zavolejte [init(url)](https://webc.site/zh/ui/api). Soubor `ui/Captcha.hix/default.js` má již přiřazeno vyskakovací okno ověřovacího kódu. Odpovídá pouze za nastavení funkce pro získávání otázek; odpověď adaptér přepošle zpět do původního RPC.

Požadavky vyžadující ověření čekají v řadě. Vyskakovací okno se otevře a komponenta ověřovacího kódu se načte až tehdy, když přijde řada na aktuální požadavek; během toho se zobrazuje `Load`. Po zrušení požadavku nebo odhlášení webu se již nepřipojí neplatný ověřovací kód.

## Samostatné zapnutí ověřovacího kódu

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Vlastní získávání otázek

Upravte soubor `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registruje funkci pro získávání otázek a vrátí funkci pro odhlášení. Výchozí `load(signal)` přijímá `AbortSignal` a vrátí `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Bodové vybírání s proudicím efektem

Ve výchozím nastavení probíhá u každé otázky jedno kolo. Komponenta předá animaci WebP vrácenou serverem přímo prohlížeči, který ji přehraje a postupně zobrazí tři nápovědné ikony. Po doplnění všech bodů adaptér zakóduje identifikátor otázky a souřadnice původního obrázku jako odpověď a znovu spustí aktuální volání. Při změně otázky se uvolní dočasné adresy předchozí animace i nápovědného obrázku.

## Výsledky získávání a odesílání otázek

- Tělo odpovědi `POST /captcha` obsahuje binární data otázky ve formátu hix. Adaptér je dekoduje na `[seed, round_li, width, height]` a předá je komponentě [Captcha](https://webc.site/zh/ui/Captcha). Při selhání požadavku se vyvolá chyba.
- `send(answer)` znovu spustí původní RPC s zakódovanou odpovědí. Pokud se ověřovací kód objeví znovu, vrátí se bajty otázky; prázdné pole bajtů znamená, že je třeba otázku získat znovu. Vrácení `true` signalizuje konec procesu ověřování; obchodní výsledek nebo chybu původního RPC nadále přijímá původní volající.
- U běžných nebo streamovaných požadavků se vyskakovací okno automaticky otevře při obdržení `STATE_CAPTCHA` v prvním snímku. Pokud již otázka existuje, zobrazí se přímo; požadavek `POST https://api.example.com/v1/captcha` se odešle pouze tehdy, když otázka chybí nebo uživatel klikne na obnovení.
- Klient samostatně znovu provede původní volání a zapíše odpověď do pole `extra_li` v těle požadavku, typ `EXTRA_CAPTCHA_ANSWER`. Odpověď se použije přímo v binárním tvaru, ostatní rozšíření zůstávají beze změny. Po nesprávné odpovědi se ve stejném vyskakovacím okně zobrazí jiná otázka. Pokud je před odesláním obchodního požadavku nutné ověření, zavolejte `reqCap` nebo `streamCap`.
- Pro více požadavků se postupně zobrazí vyskakovací okna a každý z nich odešle vlastní odpověď. Při zavření vyskakovacího okna se příslušný požadavek ukončí chybou `AbortError`. Před přepnutím na jiný web zavolejte `unset()`, abyste zavřeli vyskakovací okno, zrušili frontu a odhlásili nastavení.
