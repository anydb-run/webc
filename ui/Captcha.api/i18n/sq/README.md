---
publish: false
---

# Interfaca binare për CAPTCHA-në e fluturimit

Në direktorin rrënjë të WebC, ekzekutoni `bun run captcha` për të nisur shërbimin lokal Bun. Demonstrimi dhe shërbimi i serverit përdorin të njëjtën Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Kërkimi i pyetjes kryhet me POST te `/captcha`. Përgjigja përmban me radhë: 16 bajte identifikues pyetje, 2 bajte gjatësi SVG, SVG dhe 4333 bajte të dhëna loje. Të dhënat e lojes përbëhen nga 8 bajte farë lëvizjeje, 5 bajte orientim fillestar dhe 4320 bajte të dhëna të ndërthurura grimcash. Çdo UFO ka 288 grimca; çdo grimcë përdor tre bajte për pozicionin tri-dimensional dhe ndriçimin. Serveri, sipas farës së ruajtur në biletë, riprodhon çifonin, goditjet e vazhdueshme dhe teletransportin. Klienti nuk duhet të dërgojë pozicion apo ngjarje teleportimi.
- Verifikimi dërgon te `/captcha/verify`: identifikues pyetje, 2 bajte operacionesh, 4 bajte përshkrues trajte, operacionet koadër pas koadëri dhe trajta. 20 hapë në sekondë, deri në 500 hapë dhe 63 pika
- Numrat e plotë multibyte janë little-endian, lloji i mesazhit është `application/octet-stream`. Përgjigjet kompresohen kur mbështetet gzip. Verifikimi i kaluar kthen 204, ai i dështuar kthen 422. Asnjera nuk ka trup përgjigjeje. Klienti ripohet për të marrë pyetjen vetëm pas klikimit të përsëritjes. Çdo biletë verifikohet vetëm një herë.
- Shërbimi Bun vendos `maxRequestBodySize` në 837. Rruga e verifikimit refuzon kërkesat pa gjatësi (411), kërkesat e gjata (413) dhe kërkesat me kodim përmbajtjeje (415). Wasm kontrollon numrin e hapave, kohën dhe gjatësinë totale para rilodhimit.
- Shërbimi i serverit lexon `{ id, commands, trace, passed }` përmes kthimit opsional `onTrace`. Demonstrimi e ruan biletën brenda procesit dhe nuk është i lidhur me seancat e biznesit.
