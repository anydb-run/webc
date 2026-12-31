# Materiale de bază și token-uri de design pentru sticlă lichidă

Oferă token-uri CSS unificate la nivelul întregului site pentru variabilele vizuale și de aspect din `:root`, precum și clasa `.Lg` pentru suprafețe semitransparente cu efect de sticlă lichidă, permițând gazdei să suprascrie variabilele pentru a personaliza dintr-o singură mișcare tema și lățimea paginii.

## Puncte cheie de integrare

În punctul de intrare al componentelor care utilizează materiale de sticlă, importați `./ui/Lg/_.js`. Adăugați direct clasa `Lg` containerului sau referențiați următoarele variabile în stilurile componentei. Suprascrierea temei se aplică pe containerul corespunzător; nu este necesară înregistrarea de callback-uri JavaScript.

## Exemple de utilizare

```js
const panel = $div('Lg')
```

## Pictograme universale

Folosiți `mask-image` pentru a referenția `--ico-chevron` (săgeată frântă), `--ico-check` (bifă) sau `--ico-clear` (eliminare circulară), folosind `currentColor` pentru a urma culoarea textului. Săgeata frântă este orientată implicit spre dreapta. Setați `scale var(--ico-forward-x) 1` pentru a indica înaintarea, iar `scale var(--ico-back-x) 1` pentru a indica revenirea. Direcția urmează cel mai apropiat container cu `dir="rtl"` sau `dir="ltr"`.

## Variabile și stiluri integrate

- Token-uri de culoare: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradări de suprafață și textură pentru titluri: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, precum și degradările reutilizabile definite unitar `--bg-ctl` (suprafață sticloasă pentru butoane/selectoare), `--bg-err` (roșu de avertizare), `--bg-hint` (nuanță deschisă a culorii tematice), `--bg-lift`/`--bg-lift-hot` (suprafață deschisă ridicată și stare la trecerea mouse-ului), `--bg-code` (fundal pentru cod); componentele le referă direct prin `var(--bg-*)`, fără a mai defini separat degradări de rezervă pentru fiecare
- Jetoane pentru layout și ritm: `--w-max` (lățime maximă globală a containerului, implicit `1360px`), `--pad-x` (`24px` pe desktop / `16px` pe mobil), `--sp-sec` (spațiu liber deasupra titlurilor de secțiune `16px` / `14px` pe mobil), `--nav-top` (deplasare superioară a barei laterale fixate `68px`, comutând automat la `16px` în starea de minimizare `:root.NavHide`)
- `.Lg` oferă un fundal de sticlă mată semitransparentă, o chenară subțire și o evidențiere în partea superioară.
- `.LgPanel` oferă chenar, umbră și limitarea dimensiunilor pentru panoul derulant. `.LgOption` folosește Flex pentru a alinia numele opțiunii și textul auxiliar pe coloane separate.
- `.LgEllipsis` afișează textul pe o singură linie care depășește lățimea disponibilă sub formă de puncte de suspensie. Când este plasat într-un container Flex imbricat, setați `min-width: 0` pe părintele care trebuie să se restrângă.
