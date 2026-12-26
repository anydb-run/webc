# Višejezični trodimenzioni tekst

Контуре текста и глифа цртају се синхрони: прво се на основном слоју наноси дијагонално шрафурење, затим се подиже нижи одмак и виши горњи пужив скелет, па се одоздо нагоре уводи чврста боја. При спојању основ

Pored [3D natpisa](../../../Word3d/i18n/zh/README.md) dovoljno je staviti `.Brief` koji sadrži samo tekst. Kada se koristi samostalno, host obezbeđuje uređaj, [parametre natpisa](../../../wgpu/draft/letter.js) i petlju kadrova.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Pre inicijalizacije, u `pose` upišite tri boje gradijenta licea i boju bočne strane. Svakog kadra ažurirajte parametre i pozovite `draw(progress, force)`; progres pisanja se kreće od 0 do 1. Promene dimenzija, fonta ili prevoda podstiču host da ponovo rasporedi tekst.
- Posle slanja platna, preuzima originalni tekstualni čvor; nije potrebno preklapati drugi sloj teksta. Kada host nije vidljiv ili smanjuje dinamičke efekte, pozovite `hide()`; pri ukidanju pozovite `dispose()`. Prazna poruka, sadržaj sa više čvorova i okruženja u kojima se ne može stvoriti platno zadržavaju originalno postavljanje.
- [Kineski potezi](../../js/han.js) kontrolišu isključivo redosled pojavljivanja. Svaki par heksadecimalnih cifreda označava redom horizontalnu i vertikalnu koordinatu, a razmak označava podizanje pera. Karakteri bez konfiguracije razvijaju se duž glifa u redosledu čitanja; ligature i kombinovački znakovi zadržavaju postavljanje celog reda.
