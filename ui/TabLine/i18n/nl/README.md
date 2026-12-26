# Tabbalk met korte onderstrepingen

Voer `webc add TabLine` uit. Geschikt om binnen hetzelfde gebied tussen verschillende weergaven te wisselen, bijvoorbeeld «Recent gelezen» en «Mijn favorieten». Het actieve tabblad wordt aangegeven met donkere tekst en een korte onderstreping. Gebruik [Tab](https://webc.site/zh/ui/Tab) als u een eigen inhoudspaneel nodig heeft of de selectie wilt opslaan.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Leesgeschiedenis', ['Recent gelezen', 'Mijn favorieten'])
```

- `TabLine(dom, value_li, active_val, onChange)` koppelt de tabbladen in de opgegeven volgorde; de waarden kunnen getallen of strings zijn. De pagina rendert de initiële inhoud zelf.
- `init(title, label_li)` stelt in één keer de toegankelijkheidsnaam van de tabbalk en de tekst van elk item in. Roep deze functie opnieuw aan bij het wisselen van taal om de geselecteerde item en focus te behouden.
- Wissel van tabblad door te klikken of de pijltjestoetsen links en rechts te gebruiken; `Home` en `End` brengen u naar het eerste respectievelijk laatste tabblad. Wanneer de geselecteerde waarde verandert, wordt `onChange(value, keyboard)` aangeroepen, zonder retourwaarde. `keyboard` geeft aan dat het wisselen via pijltjestoetsen of de Home/End-toetsen is gebeurd, wat handig is om de focus te herstellen na het opnieuw opbouwen van een formulier.
- `setVal('saved')` wisselt actief; `setVal('saved', false)` synchroniseert alleen de selectiestatus. Roep `unmount()` aan bij het verlaten van de pagina.

[Auth](https://webc.site/zh/ui/Auth) combineert dit component met [DropChoice](https://webc.site/zh/ui/DropChoice). Wachtwoord- en sms-inloggen delen één tabblad; het vervolgkeuzemenu toont de huidige methode aan.
