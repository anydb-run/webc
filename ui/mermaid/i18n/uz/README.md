# Mermaid oqim diagrammasini SVG'ga o'zgartirish

Brauzer va server tomonida sahifa elementlariga murojaat etmasdan oqim diagrammasini bevosita yaratish mumkin. `Md` Markdown komponenti faqat `mermaid` kod blokiga duch kelsa renderlovchini yuklaydi.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Kirish qatlami"]
    direction LR
    A["Shlyuz<br>9000"] --> B["Xizmat"]
  end
  B ==>|Yozish| C[("Saqlash")]`)
```

- `mermaid(src)` SVG satrini sinxron qaytaradi. Diagramma turi qo'llab-quvvatlanmasa yoki tugunlar bo'lmasa, bo'sh satr qaytariladi, `Md` dastlabki kod blokini saqlab qoladi.
- `isFlowchart(src)` faqat `flowchart` yoki `graph` deklaratsiyasini tekshiradi; alohida kiritilganda joylashuv va chizish kodlari yuklanmaydi.
- Tugun koordinatalarini o'qish uchun ketma-ket `parseFlow(src)`, `layoutGraph(parsed)` va `renderSvg(layout)` funksiyalari chaqiriladi. Tahlil muvaffaqiyatsiz bo'lsa, `parseFlow` `null` qiymatini qaytaradi.

## Joylashuv

- `TD`, `TB`, `BT`, `LR`, `RL` rejimlari qo'llab-quvvatlanadi. Ichma-ich guruhlarda yo'nalishni `direction` orqali alohida belgilash mumkin.
- Guruh sarlavhasi ramka ustida joylashadi, chapdagi qisqa chiziq ramka bilan bir tekislanadi. Qatlamlar orasidagi ulanishlar o'rta qatlamning tashqi tomonidan o'tadi. Tor ekranlarda `Md` diagrammasi ichida gorizontal aylantirish mumkin.
- Tugunlarda `<br>` yoki `\n` orqali satr almashish mumkin. Birinchi satrda nom, keyingi satrlarda kichikroq shrift bilan tushuntirish ko'rsatiladi.
- To'g'ri to'rtburchak, yumaloq qirrali to'rtburchak, kapsula, silindr, romb, doira va subprotsess tugunlari, shuningdek, uzluksiz, shtrixli, qalin chiziqlar hamda ikki tomonlama o'qlar qo'llab-quvvatlanadi.

## Ranglar

Eng tashqi guruh va ulanish belgilari shaffof, ichma-ich guruhlarning rangi och kulrang, tugunlar oq fonli. Ulanishlar belgi ramkasi joyida uziladi, matn ustidan o'tib ketmasligi uchun. Standart ravishda soyalar qo'llanilmaydi.

- `--mmd-border` guruhlar va tugunlar ramkalarini yagona tarzda boshqaradi.
- `--mmd-accent` sarlavha qisqa chizig'i, qalin chiziq va ularning belgilarini boshqaradi; standart ravishda saytning asosiy `--c-main` rangi qo'llanadi. `--mmd-line` oddiy ulanishlarni boshqaradi.
- `--mmd-fg` va `--mmd-sub` mos ravishda asosiy matn va tushuntirish matnini boshqaradi. Ulanish belgilari yarim qalin shriftda yoziladi, ramka matn bilan bir xil rangda, chiziq kengligi matn chiziqlarining qalinligiga qarab belgilanadi. Qalin chiziqli belgilar asosiy rangda, oddiy belgilar tushuntirish matni rangida ko'rsatiladi.
- `--mmd-group` ichma-ich guruhlarning fon rangini, `--mmd-card` tugunlar fon rangini boshqaradi. `--mmd-node` tugun fon rangini almashtirishi mumkin.
- Diagrammada `style` yoki `classDef` orqali belgilangan tugun ranglari standart uslubdan ustun keladi.
