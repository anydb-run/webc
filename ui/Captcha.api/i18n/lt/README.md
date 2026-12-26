---
publish: false
---

# Skrydžio patvirtinimo kodų dvejetainė sąsaja

WebC šaknies kataloge paleidus `bun run captcha` startuojamas vietinis „Bun" serveris. Demonstracija ir serveris naudoja bendrą Wasm modulį.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Atimant užduotį siunčiama POST į `/captcha`. Atsakyme iš eilės: 16 baitų užduoties numeris, 2 baitų SVG ilgis, SVG ir 4333 baitų žaidimo duomenys. Žaidimo duomenys sudaryti iš 8 baitų judesio sėklos, 5 baitų pradinės krypties ir 4320 baitų persipinančių dalelių duomenų. Kiekvienas skraidantis diskas turi 288 daleles; kiekviena apžymima trimis bitymis trečiojo dydžio padėčiai ir ryškumui. Serveris pagal biliete išsaugotą sėklą atkartoja kruizinį skrydį, nuolatinį pataikymą ir perėjimą, o klientui nereikia siųsti padėties ar teleportacijos įvykių.
- Patikrinant siunčiama POST į `/captcha/verify` su užduoties numeriu, 2 baitų operandu, 4 baitų trajektorės deskriptoriumi, kadro operacijomis ir trajektorė. Fiksuotas dažnis – 20 žingsnių per sekundę, maksimumas – 500 žingsnių ir 63 trajektorės taškai. 22 baitų antraštė, prie jos pridedamos operacijos ir trajektorė, visas paketas neviršija 837 baitų. Klientas siunčia nespaustą binarinių duomenų užklausos kūną, privalomas `Content-Length`. Kiekvienos operacijos aukščiausias bitas nurodo šaudymą, kiti 7 bitai – posūkio ranktelės padėtį.
- Daugiabiciai sveikieji skaičiai rašomi mažuoju galu, žinutės tipas – `application/octet-stream`. Kai palaikomas gzip, atsakymai siunčiami suspausti. Sėkmingas patikrinimas grąžina 204, nesėkmingas – 422. Abiem atvejais atsakymo kūno nėra. Klientas iš naujo atsiima užduotį tik paspaudus „Bandyti iš naujo". Kiekvienas bilietas patikrinamas tik kartą.
- Bun servisetas nustato `maxRequestBodySize` į 837. Patikrinimo maršrutas atmesta užklausas be ilgio (411), per ilgas užklausas (413) ir užklausas su turinio kodavimu (415). Wasm prieš atkartojimą patikrina žingsnių skaičių, trukmę ir bendrą ilgį.
- Serveris per neprivalomą `onTrace` grįžtamąjį kvietimą skaito `{ id, commands, trace, passed }`. Demonstracinėje versijoje bilietai saugomi proceso viduje ir nepririšiami prie verslo sesijų.
