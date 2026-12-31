# Gabay sa Pagsulat at Pag-debug ng mga Demo

Bawat component ay may sarili at hiwalay na preview sa ilalim ng `ui/<Comp>/demo/`, na walang kinakailangang backend dependency at may multi-language support, upang madali itong i-debug nang hiwalay at i-verify gamit ang browser automation.

## 1. Mga Pamantayan sa Pagsulat ng Demo (`ui/<Comp>/demo/`)

- Ang entry file na `demo/_.js` ay nag-e-export ng isang pure function na `(dom) => unmount`; sa pag-unmount, gamitin ang `$unRoot(wrap, [...])` para linisan ang component, ang `i18n` subscription, at ang mga DOM node.
- Ang teksto ng demo ay nakasulat sa `demo/i18n/zh/_.nt` at ina-refresh nang in-situ gamit ang `$i18n` (ipinagbabawal ang hardcoding ng mga natural-language string, at hindi rin pinapayagan ang paggamit ng `_.nt` ng mismong component kapag walang `demo/i18n/`).
- Para sa layout ng mga pangkalahatang container, unahing mag-reuse ng [ui/_demo](../../../ui/_demo/_.js) (tulad ng `DemoRow`, `DemoCol`, `DemoMsg`); ang mga style na partikular sa demo ng component ay isinusulat sa `demo/_.styl`. Ipinagbabawal na ilipat pabalik sa `_.styl` ng mismong component ang mga spacing, background, o border na para lamang sa display.
- Ipinagbabawal ang pagsulat ng `@import '../_.styl'` o anumang cross-component na `@import` sa `demo/_.styl`; ang component na idedemo at ang mga dependency nito ay dapat i-introduce gamit ang JS `import`.
- Gamitin ang simulated data para ipakita ang mga core state at typical interaction, at iwasan ang mga paulit-ulit o hindi kinakailangang elemento:
  - Huwag ulitin sa demo ang pangalan ng component, mahahabang pagpapakilala, o mga language switch button tulad ng 「中文 / English」
  - Ang top bar ng demo site ay may integrated na [I18n](../../../ui/I18n/); kapag nagde-debug ng isang component gamit ang `bun dev <Comp>`, awtomatikong ikakabit ng [dev.js](../../../pkg/cli/src/cmd/dev.js) ang global language switcher sa kanang itaas na sulok
  - Ang mga modal/popup class component (tulad ng [Box](../../../ui/Box/)) ay dapat i-trigger ng pag-click sa button; huwag itong awtomatikong ipakita sa pag-mount dahil maaari nitong takpan ang buong pahina

## 2. Mga Local Debug Command

- Simulan ang preview ng buong library site (awtomatikong muling bubuuin ang index at maghahot-refresh kapag may bago o binagong component o i18n entry sa `ui/`):

```sh
bun dev
```

- Simulan ang isolated preview para sa isang component (sumusuporta sa HMR at hot update ng mga i18n entry):

```sh
bun dev Copy
```

- Gamitin ang parehong URL sa browser: `http://127.0.0.1:3000` (gamitin ang `127.0.0.1` sa halip na `localhost`).

## 3. Browser Acceptance Checklist

- Suriin kung walang 4xx/5xx o script exception sa console at sa mga network request.
- Tiyaking walang horizontal scroll overflow sa desktop (`1280x800`) at mobile (`390x844`).
- Kapag nagpapalit ng wika (tulad ng Chinese / English / Japanese / Arabic RTL), dapat mag-update nang sabay-sabay ang pamagat ng demo, mga button, at mga status text.
- Tiyaking gumagana nang maayos ang mga tab, dropdown selection, pagbubukas ng popup, pagsasara gamit ang Esc o mask, feedback sa pag-copy, search filter, at keyboard navigation.
- Tiyaking pantay ang alignment ng mga border sa card list, input field, code block, at icon button, at walang text na naiipit o napipilitang mag-wrap.
