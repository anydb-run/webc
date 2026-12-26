# Cnaipe malartaithe teangacha agus pop-up roghnúcháin scrolaithe fhoirmiúil

Comhtháthaigh liosta teangacha `@i18n.site/lang`, agus úsáid `Box` agus `Scroll` chun eispéireas malartaithe teanga gan athnuachan a sholáthar.

Tar éis cliceáil ar an gcnaipe, taispeántar an t-ailbhrí `Load` ar dtús, agus ansin luchtaítear an liosta teangacha agus an comhpháirt scrollaithe. Is féidir é a dhúnadh le linn an fanacht; mura n-éiríonn leis an luchtú, is féidir triail a dhéanamh arís sa dialóg.

## Príomhphointí comhtháthaithe

Léimroinn an aipe saincheaptha: allmhairigh ó `ui/$i18n/_.js` agus glaoigh ar `init(lang_li, from_lang, initial)` ar dtús. Úsáideann `I18n(dom)` liosta teangacha an rith-ama go bhfochtar. Is féidir `code_li` a shonrú chun an raon a theorannú. Nuair a roghnaítear teanga, glaoigh an comhpháirt ar `setLang(code)` ar dtús, agus ansin cuir `onPick(code)` roghnach chun feidhme; is áit oiriúnach í seo chun an seoladh a nuashonrú.

## Sampla úsáide

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Sonraíocht an chomhéadain

- As-soláthar réamhshocraithe `I18n(dom, code_li, pop_dom, onPick)`: nascann sé cnaipe deilbhín teanga agus tugann sé `unmount()` ar ais
- Oscailleann an t-onnmhairigh ainmnithe `i18nOpen(pop_dom, code_li, onPick, onClose)` fuinneog roghnúcháin teanga go díreach agus tugtar feidhm dhúnaithe ar ais. Mar shampla: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
