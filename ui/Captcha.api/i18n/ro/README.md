---
publish: false
---

# Interfața binară a captcha-ului de zbor

În directorul rădăcină WebC, rulează `bun run captcha` pentru a porni serviciul local Bun. Demo și serverul partajază un singur fișier Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Pentru obținerea provocării se trimite un POST către `/captcha`. Răspunsul conține succesiv: identificatorul provocării (16 octeți), lungimea SVG (2 octeți), SVG-ul și date de joc (4333 octeți). Datele de joc sunt compuse dintr-o sămânță de mișcare (8 octeți), o orientare inițială (5 octeți) și 4320 de octeți de date de particule intercalate. Fiecare farfurie are 288 de particule, fiecare particulă fiind codificată cu trei octeți pentru poziția tridimensională și luminozitate. Serverul redă croazieră, impact continuu și sărituri în funcție de sămânța stocată pe bilet; clientul nu trebuie să transmită evenimente de poziție sau de teleportare.
- Verificarea trimite la `/captcha/verify` identificatorul provocării, un număr de operații (2 octeți), un descriptor de traiectorie (4 octeți), operațiile pe cadru și traiectoria. Tactul este fix de 20 de pași pe secundă, cu un maxim de 500 de pași și 63 de puncte de traiectorie. Antetul de 22 de octeți plus operațiile și traiectoria formează un pachet de cel mult 837 de octeți. Clientul trimite o cerere binară necomprimată, cu `Content-Length` obligatoriu. Bitul cel mai semnificativ al fiecărei operații indică tragerea, iar celelalte 7 biți indică poziția glisorului.
- Numerele întregi pe mai mulți octeți sunt în ordine little-endian; tipul mesajului este `application/octet-stream`. Răspunsurile sunt comprimate când gzip este acceptat. Verificarea reușită returnează 204, cea eșuată returnează 422; niciuna nu conține corp de răspuns. Clientul reiau provocarea abia după ce dă click pe „încearcă din nou". Fiecare bilet este verificat o singură dată.
- Serviciul Bun setează `maxRequestBodySize` la 837. Rutina de verificare respinge cererile fără lungime (411), cererile prea lungi (413) și cererile cu codificare de conținut (415). Wasm verifică numărul de pași, durata și lungimea totală înainte de redare.
- Serverul accesează `{ id, commands, trace, passed }` prin callback-ul opțional `onTrace`. Demonstrația păstrează biletele în proces, fără integrare în sesiunea de afaceri.
