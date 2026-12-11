# Gabay sa Pagsulat at Pag-debug ng mga Demo

Ang bawat component ay may sarili at hiwalay na preview sa ilalim ng `ui/<Comp>/demo/`, na walang kailangan ng backend prerequisite chain at multi-language adaptation, kaya madali itong i-debug nang hiwalay at i-automate para sa browser acceptance.

## 1. Mga Pamantayan sa Pagsulat ng Demo (`ui/<Comp>/demo/`)

- Ang entry file na `demo/_.js` ay nag-e-export ng isang pure function na `(dom) => unmount`. Kapag nag-u-unmount, gamitin ang `$un([...], () => $rm(dom, wrap))` para linisin ang component, ang `i18n` subscription, at ang mga DOM node.
- Ang teksto ng demo ay isinusulat sa `demo/i18n/zh/_.nt` at ina-update nang in-situ gamit ang `$i18n` (ipinagbabawal ang pag-hardcode ng natural-language string, at hindi rin pinapayagan ang pag-reuse ng `_.nt` ng mismong component kapag walang `demo/i18n/`).
- Para sa layout ng mga pangkalahatang container, unahing i-reuse ang [ui/_demo](../../ui/_demo/_.js) (tulad ng `DemoRow`, `DemoCol`, `DemoMsg`). Ang mga partikular na style para sa demo ng component ay isinusulat sa `demo/_.styl`. Ipinagbabawal na isulat pabalik sa `_.styl` ng mismong component ang mga spacing, background, o border na para lamang sa display.
- Ipinagbabawal ang pagsulat ng `@import '../_.styl'` o anumang cross-component `@import` sa `demo/_.styl`. Ang component na idino-demo at ang mga dependency nito ay dapat i-import gamit ang JS `import`.
- Gamitin ang simulated data para ipakita ang pangunahing estado at mga tipikal na interaksyon, at iwasan ang paulit-ulit o hindi kinakailangang elemento:
  - Huwag nang ulitin sa demo ang pangalan ng component, mahahabang pagpapakilala, o ang button sa pagpapalit ng wika na「Tsino / Ingles」
  - Ang top bar ng site ay mayroon nang integrated na [I18n](../../ui/I18n/). Kapag nagde-debug ng isang component gamit ang `bun dev <Comp>`, awtomatikong ikakabit ng [dev.js](../../pkg/cli/src/cmd/dev.js) ang isang global language switcher sa kanang itaas na sulok
  - Ang mga modal/popup component (tulad ng [Box](../../ui/Box/)) ay dapat i-trigger ng pag-click sa button; huwag itong awtomatikong ipakita sa pag-mount dahil maaari nitong takpan ang buong pahina

## 2. Mga Command para sa Lokal na Pag-debug

- Simulan ang preview ng buong library site (awtomatikong muling bubuo ang index at maghahot-refresh kapag may bago o binagong component o entry sa `ui/`):

```sh
bun dev
```

- Simulan ang isolated preview para sa isang component (sinusuportahan ang HMR at hot update ng mga entry):

```sh
bun dev Copy
```

- Gamitin ang `http://127.0.0.1:3000` sa browser (gamitin ang `127.0.0.1` sa halip na `localhost`).

## 3. Checklist para sa Browser Acceptance

- Suriin na walang 4xx/5xx o script exception sa console at sa mga network request.
- Tiyaking walang horizontal scroll overflow sa desktop (`1280x800`) at mobile (`390x844`).
- Kapag nagpapalit ng wika (tulad ng Zh / En / Ja / Ar RTL), dapat mag-refresh nang sabay-sabay ang pamagat ng demo, mga button, at mga status text.
- Tiyaking gumagana nang maayos ang mga tab, dropdown selection, pagbubukas ng popup, pagsara gamit ang Esc/mask, feedback sa pag-copy, search filter, at keyboard navigation.
- Tiyaking pantay ang alignment ng mga border sa card list, input field, code block, at icon button, at walang text na naiipit o napipilitang lumipat ng linya.
