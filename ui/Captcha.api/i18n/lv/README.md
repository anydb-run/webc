---
publish: false
---

# Lidojuma verifikācijas koda binārais saskarne

WebC saknes direktorijā palaidiet `bun run captcha`, lai uzsistu lokālo Bun pakalpojumu. Demonstrācija un serveris kopīgo vienu Wasm failu.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Lai saņemtu uzdevumu, nosūtiet POST pieprasījumu uz `/captcha`. Atbildē secīgi tiek atgriezti 16 baitu uzdevuma ID, 2 baitu SVG garums, SVG un 5761 baits spēles datu.
- Pārbaudei uz `/captcha/verify` nosūtiet uzdevuma ID, 2 baitu operāciju skaits, 4 baitu trajektorijas desriptoru, kadru pa kadram veiktās operācijas un trajektoriju. Veselam iepakojumam nedrīkst pārsniegt 837 baitus. Katras operācijas augstākais bits norāda šaušanu, bet pārējie 7 biti — slīdeņa pozīciju.
- Daudzbaitu veseli skaitļi tiek glabāti mazās kārtības formātā, ziņojuma tips ir `application/octet-stream`. Ja pārbaude izdota, tiek atgriezta 204; ja ne — 422. Katra biliete tiek pārbaudīta tikai vienu reizi.
- Serveris ar optionālo `onTrace` apstrādi lasa `{ id, commands, trace, passed }`. Demonstrācijā biliete tiek saglabāta procesī, bet nav pieslēgta lietojumprogrammas sesijai.
