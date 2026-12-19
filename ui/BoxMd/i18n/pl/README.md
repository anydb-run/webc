# Czytanie Markdowna w wyskakującym oknie

Uruchom `webc add BoxMd`, aby wyświetlać umowy użytkownika, dokumentację pomocniczą i strony informacyjne. Podczas wywoływania przekaż adres pliku Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ponownie wykorzystuje [Box](https://webc.site/zh/ui/Box) i [Md](https://webc.site/zh/ui/Md). Domyślnie jest montowany w węźle głównym strony; po zamknięciu przywracane jest poprzednie skupienie, a `await BoxMd(url)` zwraca `false`. Wyskakujące okno służy wyłącznie do czytania; jego zamknięcie nie zapisuje zgody.

- Komponent wysyła żądanie `GET` pod adres dokumentu; w przypadku sukcesu serwer zwraca bezpośrednio tekst Markdown. Komponent odczytuje treść za pomocą `Response.text()`. W przypadku błędów sieciowych lub odpowiedzi spoza zakresu 2xx wyświetlany jest przycisk ponowienia próby.
- Zmienna `$LANG` w adresie jest zastępowana bieżącym językiem, np. `/legal/zh/terms.md`. Po zmianie języka w wyskakującym oknie treść jest ponownie ładowana, a poprzednie żądanie zostaje przerwane.
- Pierwszy nagłówek pierwszego poziomu w dokumencie jest wyświetlany nad treścią. Linki względne i obrazy są interpretowane względem katalogu dokumentu.
- Wyskakujące okno zajmuje maksymalnie 76% wysokości okna widoku, a przewijalna sekcja treści — maksymalnie 68%. Krótkie dokumenty dostosowują rozmiar do zawartości, a długie są przewijane za pomocą wirtualnego paska przewijania w [Scroll](https://webc.site/zh/ui/Scroll), obsługującego przeciąganie, kółko myszy i gesty dotykowe.
- Po otwarciu wyskakującego okna natychmiast wyświetlany jest [Load](https://webc.site/zh/ui/Load), równocześnie pobierany jest dokument, a komponenty renderowania i przewijania są ładowane w miarę potrzeby. W przypadku niepowodzenia ładowania można spróbować ponownie. Naciśnięcie `Esc` zamyka jedynie najwyższe wyskakujące okno. W przypadku ręcznego zamknięcia należy użyć eksportu o nazwie `mdDialog(url, dom?)`, który zwraca `[result, close]`. Wywołanie `close()` zamyka wyskakujące okno, a `await result` czeka na jego zakończenie.
