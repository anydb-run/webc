---
publish: false
---

# Binární rozhraní letového ověřovacího kódu

V kořenovém adresáři WebC spusťte `bun run captcha` a aktivujte místní službu Bun. Ukázka a server sdílejí jeden Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Získání úlohy: odešle POST požadavek na `/captcha`. Odpověď obsahuje po sobě 16 bajtů ID úlohy, 2 bajty délky SVG, SVG a 4333 bajtů herních dat. Herní data se skládají z 8 bajtů semene pohybu, 5 bajtů počáteční orientace a 4320 bajtů propletených dat částic. Každé UFO má 288 částic, každá částice je popsána třemi bajty představujícími polohu ve 3D a jas. Server podle semene uloženého v lístku znovu přehraje křižování, neustálé trefy a teleportaci; klient nemusí odesílat polohu ani události přesunu.
- Ověření: odesílá na `/captcha/verify` ID úlohy, 2 bajty počtu operací, 4 bajty deskriptoru trajektorie, po rámecké operace a trajektorie. Pevných 20 kroků za sekundu, maximálně 500 kroků a 63 bodů trajektorie. 22bajtová hlavička plus operace a trajektorie, celý balík maximálně 837 bajtů. Klient odesílá nezkompresované binární tělo požadavku, které musí obsahovat `Content-Length`. Nejvýznamnější bit každé operace označuje výstřel, zbylých 7 bitů udává polohu posuvníku.
- Vícebajtová celá čísla jsou v little-endian pořadí, typ zprávy je `application/octet-stream`. Pokud je podporován gzip, odpověď se komprimuje. Přesné ověření vrací 204, neprojdou 422. Obě odpovědi nemají tělo. Klient získá novou úlohu až po kliknutí na Zkusit znovu. Každý lístek se ověří pouze jednou.
- Služba Bun nastaví `maxRequestBodySize` na 837. Ověřovací routes odmítá požadavky bez deklarované délky (411), příliš dlouhé požadavky (413) a požadavky s kódováním obsahu (415). Wasm před přehráním zkontroluje počet kroků, trvání a celkovou délku.
- Server může prostřednictvím volitelného zpětného volání `onTrace` načíst `{ id, commands, trace, passed }`. Ukázka ukládá tiket do procesu, není však propojena s obchodní relací.
