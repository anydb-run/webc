# Seamless na silk soft-light canvas background

Nagbibigay ng isang uniform na light grayish-white na silk soft-light background at basic typography reset para sa buong site, na maaaring gamitin muli sa mga hiwalay na canvas container sa pamamagitan ng `.Bg`.

## Mga pangunahing punto sa pag-integrate

Sa entry point ng application, i-import nang isang beses ang `import './ui/Bg/_.js'` para mailapat ang background at mga panuntunan sa font sa buong page. Para sa lokal na container, gamitin ang `Bg` class. Walang mounting callback o unmount handle.

## Halimbawa ng paggamit

```js
const canvas = $div('Bg')
```

## Paliwanag ng style

- Sa `@layer base`, i-set nang magkakaisa ang `html, :host` sa global na sans-serif variable font na `t`, smooth scrolling, at font hinting, upang maiwasang matakpan ang lokal na specificity ng component
- Awtomatikong i-set ang `html, body` sa fixed na viewport background na `svg/bg.svg` at pangunahing kulay-ink na `var(--c-ink, #111)`
- Para sa `code, kbd, samp, pre` at `.Mono` utility class (kasama ang `.Mono > input` / `.Mono > textarea`), i-configure nang magkakaisa ang monospace font na `c`, at i-enable ang `font-family: inherit` para sa mga form control
- Ang style class na `.Bg` ay maaaring direktang gamitin para sa background fill ng mga lokal na block
