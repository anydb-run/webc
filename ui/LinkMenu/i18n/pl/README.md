# Menu linków zewnętrznych w pasku górnym

Umieść platformy do hostowania kodu, konta w mediach społecznościowych lub inne linki zewnętrzne w jednym przycisku. Każdy link otwiera się w nowej karcie, a adres można również skopiować, korzystając z menu wywoływanego prawym przyciskiem myszy w przeglądarce.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` wyświetla linki w przekazanej kolejności. Każdy element ma postać `[klucz, adres]`; przekazuj wyłącznie zaufane adresy HTTP lub HTTPS.
- Dla pustej listy przycisk nie jest renderowany. Gdy jest tylko jeden element, kliknięcie ikony otwiera link bezpośrednio. Przy większej liczbie elementów kliknij przycisk lub naciśnij strzałki w górę/dół, aby rozwinąć menu, a następnie wybierz strzałkami i naciśnij Enter, aby otworzyć. Klawisz Esc zwija menu i przywraca fokus do przycisku.
- `github` i `atomgit` mają wbudowane ikony oraz nazwy platform. Pozostałe klucze domyślnie wyświetlają ikonę łańcucha i nazwę klucza. Nazwa klucza jest jednocześnie nazwą klasy CSS linku; można ustawić `--link-icon: url('./svg/bsky.svg')` za pomocą selektora `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- W wywołaniu zwrotnym `$i18n` można użyć `init(nazwa_menu, lista_nazw_linków)`, aby zaktualizować nazwy w pierwotnej kolejności, zachowując fokus. Jeśli pominięto listę nazw, stosowane są nazwy domyślne. Dla pojedynczego linku nazwą przycisku jest pierwszy element listy.
- `unmount()` zwija menu i usuwa węzeł wraz z nasłuchiwaczami. Można ją wywoływać wielokrotnie.
