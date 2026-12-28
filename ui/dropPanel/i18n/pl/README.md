# Rozwijanie warstwy podpowiedzi w pobliżu przycisku wyzwalającego i zarządzanie momentem jej zamykania

Można ją ponownie wykorzystać w Select, SelectSearch, DropMenu i InputDate. W połączeniu z LgPanel od Lg zapewnia spójne obramowanie, zaokrąglenia, tło i cień. Warstwa podpowiedzi jest renderowana na najwyższym poziomie przeglądarki, dzięki czemu nie jest przycinana przez przewijany kontener. Wywołujący odpowiada za zawartość, rolę, zdarzenie wyzwalające oraz fokus po otwarciu.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` zawiera przycisk wyzwalający `trigger` oraz warstwę podpowiedzi `menu`. Czwarty parametr pozwala określić element pozycjonujący; domyślnie używany jest przycisk.
- Piąty parametr `fit(menu, width, height)` dostosowuje rozmiar siatki do szerokości zewnętrznej linii i dostępnej wysokości, preferując wyświetlanie nad elementem.
- `isOpen()` sprawdza aktualny stan. Atrybut `aria-expanded` elementu wyzwalającego określa, czy warstwa jest rozwinięta, a styl warstwy można wybrać za pomocą `:popover-open`. `position()` ponownie pozycjonuje warstwę po zmianie zawartości.
- `close()` zwija warstwę, a `dismiss()` dodatkowo przywraca fokus do przycisku. Naciśnięcie klawisza Esc działa tak samo jak `dismiss()`. Warstwa jest zwijana po kliknięciu poza nią, utraceniu fokusa, przewinięciu elementu nadrzędnego lub zmianie rozmiaru okna.
- `unmount()` zwija warstwę i usuwa nasłuchiwacze; węzeł jest usuwany przez wywołującego.
