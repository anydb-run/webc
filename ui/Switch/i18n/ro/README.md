# Comută o setare

Se poate comuta făcând clic pe text, pe comutator sau apăsând tasta Spațiu după focalizare. Comutatorul folosește o casetă de bifare nativă și suportă trimiterea formularului, resetarea și operarea prin tastatură.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar existent')
```

- `Switch(dom, checked, onChange)` este dezactivat implicit. Când utilizatorul comută, se apelează funcția opțională `onChange(checked)`, care primește o valoare booleană.
- `init(text)` setează eticheta vizibilă și numele pentru cititoarele de ecran. Poate fi apelat din nou la schimbarea limbii, iar starea comutatorului rămâne neschimbată.
- Citiți sau setați starea folosind `input.checked`. Atribuirea din cod nu declanșează callback-ul. Setarea `input.disabled = true` dezactivează temporar comutatorul.
- Apați `unmount()` pentru a elimina nodul și ascultătorii de evenimente.
