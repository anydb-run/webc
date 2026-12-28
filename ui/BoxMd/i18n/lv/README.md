# Lasīt Markdown uznirstošajā logā

Izpildiet `webc add BoxMd`, lai parādītu lietotāja līgumus, palīdzības dokumentus un informācijas lapas. Izsaucot, norādiet Markdown faila adresi.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` atkārtoti izmanto [Box](https://webc.site/zh/ui/Box) un [Md](https://webc.site/zh/ui/Md). Pēc noklusējuma tas tiek piesaistīts lapas saknes mezglam; aizverot, tiek atjaunots iepriekšējais fokuss, un `await BoxMd(url)` atgriež `false`. Uznirstošais logs paredzēts tikai lasīšanai; aizverot, piekrišanas ieraksts netiek nosūtīts.

- Komponents izmanto `GET` pieprasījumu dokumenta adresei; ja serveris atbild veiksmīgi, tas tieši atgriež Markdown tekstu. Komponents nolasa galveno saturu, izmantojot `Response.text()`, un tīkla kļūdu vai ne-2xx atbilžu gadījumā tiek parādīta poga, ar ko mēģināt vēlreiz.
- Adresē esošo `$LANG` aizstāj ar pašreizējo valodu, piemēram, `/legal/zh/terms.md`. Mainot valodu uznirstošajā logā, saturs tiek pārlādēts, un iepriekšējais pieprasījums tiek pārtraukts.
- Dokumenta pirmās rindas pirmās pakāpes virsraksts tiek parādīts virs galvenā satura. Relatīvās saites un attēli tiek interpretēti attiecībā pret dokumenta direktoriju.
- Uznirstošais logs aizņem ne vairāk kā 76 % no ekrāna augstuma, bet galvenā satura ritināmā zona — ne vairāk kā 68 %. Īsi dokumenti tiek sašaurināti atbilstoši saturam, garus dokumentus var ritināt, izmantojot [Scroll](https://webc.site/zh/ui/Scroll) virtuālo ritināšanas joslu; atbalstītas ir vilkšana, ritināšanas rats un skārienvadība.
- Atverot uznirstošo logu, nekavējoties tiek parādīts [Load](https://webc.site/zh/ui/Load), vienlaikus tiek pieprasīts dokuments un, ja nepieciešams, ielādēti atveidošanas un ritināšanas komponenti. Ielādes kļūdu gadījumā var mēģināt vēlreiz. Nospiežot `Esc`, tiek aizvērts tikai augšējais uznirstošais logs. Ja nepieciešama manuāla aizvēršana, izmantojiet nosaukto eksportu `mdDialog(url, dom?)`, kas atgriež `[result, close]`. Lai aizvērtu uznirstošo logu, izsauciet `close()`; lai gaidītu uznirstošā loga darbības pabeigšanu, izmantojiet `await result`.
