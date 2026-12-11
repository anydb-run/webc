# Višestupanjski binarni CAPTCHA za odabir točke

Komponenta CAPTCHA-a za odabir točke zasnovana na binarnom protokolu okvira bez ovisnosti, podržava prebacivanje više jezika u stvarnom vremenu te konfiguraciju adresa interfejsa za generiranje i provjeru, a provjera klikova u potpunosti se odrađuje na pozadinskom sustavu.

- Montaža: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` vraća funkciju za demontažu
- Iskačući prozor: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` provjerava u staklenom iskačućem prozoru i vraća binarni token za prolazak `Uint8Array` koji je vratio pozadinski sustav
- Modul za dekodiranje protokola nalazi se u direktoriju `js/`, vraća niz položaja, nula dinamičkih dodjela objekata

## Parametri

- `dom`: čvor spremnika za montažu
- `create_url`: adresa `GET` interfejsa za dohvaćanje binarnog izazovnog okvira (obavezno)
- `verify_url`: adresa `POST` interfejsa za slanje binarnih koordinata klikova (obavezno)
- `browser_id`: identifikator veze s preglednikom `string | Uint8Array` (obavezno, bez zadane generacije)
- `fetch_bin`: binarni zahtijevalac (obavezno), potpis: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: povratna funkcija za uspješnu provjeru, prima token za prolazak `Uint8Array` koji je vratio pozadinski sustav
