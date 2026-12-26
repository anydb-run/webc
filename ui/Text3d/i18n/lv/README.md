# Multivalodu trīsdimensiju teksts

Teksts un tipogrāfiskās zīmes tiek sinhroni konturēti, vispirms pamatmelnam tiek pārklātas diagonālās līnijas, tad paceltas zemākas starplikas un augstāks augšējais došais karkass, pēc tam no lejas uz augšu tiek ietekināta cietā krāsa. Sapulcējot kopā, pamatmelns izgaismojas, diagonālās līnijas parādās tikai pamatmelna vilkņu iekšpusē, bet burta dobumi paliek caurredzami. Pārlūks atbild par fontu, ligatūrām un rindu pārslēgšanu, daudzrindu teksts pacelšanas augstumu ierobežo pēc faktiskā glifa augšējās malas.

Blakus [telpiskajam logotipam](../../../Word3d/i18n/zh/README.md) pietiek ar `.Brief` failu, kurā ir tikai teksts. Atsevišķi izmantojot, hosta nodrošina ierīci, [logotipa parametrus](../../../wgpu/draft/letter.js) un kadra ciklu.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Pirms inicializācijas laukā `pose` norāda trīs virsmas gradienta krāsas un sānu sienu krāsu. Katrā kadrā parametri tiek atjaunināti un izsaukta `draw(progress, force)`; rakstīšanas progress ir no 0 līdz 1. Izmēra, fonta vai tulkojuma izmaiņas aktivizē ietverēja pārrakstīšanu.
- Pēc kanvasa apstiprināšanas tā pārņem sākotnējo teksta mezglu, nav nepieciešams otrs teksta slānis. Ja ietverējs nav redzams vai dinamiskie efekti tiek samazināti, izsauk `hide()`; izlādot, izsauk `dispose()`. Tukšs teksts, multimezglu saturs un vides, kurās nevar izveidot kanvasu, saglabā sākotnējo izkārtojumu.
- [Ķīniešu stieņu](../../js/han.js) kontrole ietekmē tikai parādīšanās secību. Katra sešpadsmitiņu ciparu pāris secīgi apzīmē horizontālo un vertikālo koordinātu; atstarpes nozīmē stieņa pacelšanu. Nekonfigurēti rakstzīmes tiek izvietotas lasīšanas secībā pa glifu; sasaistes un kombinētie simboli saglabā rindu izkārtojumu.
