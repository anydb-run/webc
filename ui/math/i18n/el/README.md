# math Ελαφριά μετατροπή LaTeX σε εγγενές MathML με φόρτωση γραμματοσειρών κατ’ απαίτηση

Μηδενικών εξαρτήσεων, υλοποίηση σε καθαρή JS για ανάλυση μαθηματικών τύπων LaTeX και μεταγλωττιστή σε εγγενές MathML, με ενσωματωμένη αυτοφιλοξενούμενη γραμματοσειρά Latin Modern Math WOFF2 και εργαλείο έγχυσης κατ’ απαίτηση.

## Χρήση

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Έγχυση @font-face και στυλ στοιχειοθεσίας από την πλευρά του πελάτη κατ’ απαίτηση
mathFontEnsure()

// Η στατική δημιουργία ιστοτόπων (SSG) εγχέει ετικέτες κεφαλίδας μόνο σε σελίδες με τύπους
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Χαρακτηριστικά

- Η λεξική ανάλυση και η μεταγλώττιση AST παράγουν εγγενή `<math>`, `semantics` και `<annotation encoding="application/x-tex">`
- Υποστηρίζει εκθέτες και δείκτες, κλάσματα, ρίζες, πίνακες, `cases`, `align`, ελληνικά γράμματα και τελεστές απειροστικού λογισμού
- Αυτοφιλοξενούμενη γραμματοσειρά `font/math.woff2` (Latin Modern Math), με δυναμική φόρτωση κατ’ απαίτηση μέσω `ui/markdown`· οι σελίδες χωρίς τύπους δεν έχουν καθόλου επιβάρυνση γραμματοσειρών ή σεναρίων
