# Rediger éin linje på staden

Passar for kort tekst som brukarnamn og kallenamn. Trykk på blyanten eller dobbeltklikk på den gjeldande verdien. Inndatafeltet blir då bytt ut med visingslinja, og originalteksten blir markert. Trykk Enter eller på hakeikonet for å lagre, og trykk Esc eller på kryssikonet for å avbryte. Dersom du flyttar fokuset, blir utkastet lagra.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('brukarnamn', 'Dette brukarnamnet er allereie i bruk')
```

- `rename(value)` tek imot tekst der mellomrom i starten og slutten er fjerna. Ved vellukka lagring returnerer han `1`, ved avslåing `0`, og ved nettverksfeil kastar han ein feil direkte. Asynkron retur støttast.
- Tomt innhald kan ikkje sendast inn. Dersom innhaldet ikkje er endra, blir feltet berre lukka. Dersom lagringa mislykkast, blir inndataen lagra, og du kan prøve igjen etter å ha endra innhaldet. Den valfrie funksjonen `onSaved(value)` blir berre kalla når ei faktisk endring blir lagra vellukka.
- Den siste parameteren er `autocomplete`-innstillinga til det opphavlege inndatafeltet, og standardverdien er `off`.
- `init(title, invalid?)` oppdaterer etiketten og feilmeldinga ved avslåing. Funksjonen kan kallast på nytt når språket blir bytt, medan noverande inndata blir halden uendra.
- Ein ekstern knapp kan kalle `start()` for å starte redigeringa. Når du forlèt sida, skal du kalle `unmount()`.

Når fleire inndatafelt skal sendast inn samla, kan du bruke `editForm` i [EditRow](https://webc.site/zh/ui/EditRow) til å montere skjemaet på ei eiga side.
