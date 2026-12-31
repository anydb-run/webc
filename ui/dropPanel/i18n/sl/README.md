# Razširi plavajoče okno v bližini sprožilnega gumba in upravlja čas njegovega zaprtja

Na voljo za ponovno uporabo v Select, SelectSearch, DropMenu in InputDate. V kombinaciji s slogom LgPanel iz Lg enotno oblikuje obrobo, zaobljene vogale, ozadje in senco. Plavajoče okno uporablja najvišjo raven brskalnika, da ga zvitni vsebnik ne obreže. Pozivnik je odgovoren za vsebino, vlogo, sprožilni dogodek in fokus po odprtju.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` vsebuje sprožilni gumb `trigger` in plavajoče okno `menu`. S četrtim parametrom je mogoče določiti element za pozicioniranje; privzeto se uporabi gumb.
- Peti parameter `fit(menu, width, height)` lahko prilagodi velikost mreže glede na širino zunanje vrstice in razpoložljivo višino; prikaz zgoraj ima prednost.
- `isOpen()` preveri stanje. Atribut `aria-expanded` sprožilnega elementa označuje, ali je razširjen; za slog plavajočega okna je na voljo selektor `:popover-open`. `position()` znova pozicionira okno po spremembi vsebine.
- `close()` skrči okno, `dismiss()` pa hkrati vrne fokus na gumb. Pritis tipke Esc ustreza `dismiss()`. Okno se skrči ob kliku zunaj njega, izgubi fokus, zvitju zunanje vsebine ali spremembi velikosti okna.
- `unmount()` skrči okno in odstrani poslušalce dogodkov; vozlišče nato odstrani pozivnik.
