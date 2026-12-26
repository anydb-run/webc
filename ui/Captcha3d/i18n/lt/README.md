---
publish: false
---

# Kristaliniai skrandantys lėktuvai ir lankinės trajektorijos koviniai lėktuvai

Nepriklausomas žaidimas demonstruoja penkis skrandančius lėktuvus. Traukkite kovinį lėktuvą, kad nukreiptumėte; laikykite, kad atsidertumėte. Kiekvienas pataikymas iškelia vieną energijos langelį, o skrandantys lėktuvai bėga į šoną.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` yra uždavinio generavimo pusės sukurti 5761 baitų duomenys, kuriuose yra judėjimo pradini fazė ir maišytai saugomos rašto šviesos intensyvumo reikšmės. Komponentas nemato teisingo atsakymo, legandos ar tinklo.
- `onBreak(commands, input, x, y)` gauna operacijų įrašą, įvesties tipą ir sunaikinimo vietą. Koordinatės sistema yra 1000 × 1200. Laiko viršijimas sukelia `onExpire()`. Iš dviejų rezultatų sukeliamas tik vienas.
- `setActive(false)` palaido klavišus ir sustabdo piešimą, o laikas toliau eina. Išėmimui naudojama `drop()`.
- WebGPU atsakingas už žvaigždynus, kristalų atspindžius ir skrandančių lėktuvų korpusus. Sumažinus dinaminius efektus, praradus įrenginį arba neturint WebGPU, išlaikomi plokštuminiai skrandantys lėktuvai, raštai ir tas pats valdymas.
- Tekstą pateikia komponento žodynas. Slankiklis ir paaiškinimas dalijasi horizontalio vidurinio taško; keičiant kalbą vietoje atnaujinami tekstas, prieinamumo pavadinimai ir atgalinio skaičiavimo skaitmenys.
