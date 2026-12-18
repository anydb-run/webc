# Πολλαπλών γύρων δυαδικό CAPTCHA επιλογής σημείων

Συστήμα click-based CAPTCHA βασισμένο στο πρωτόκολλο binary encoding του `@i18n.site/icode`, με ενσωματωμένη ανάκτηση challenge μέσω `POST /captcha`, ανανέωση challenge στην ίδια θέση σε αποτυχία, πολυγλωσσική άμεση αλλαγή γλώσσας και FIFO σειριακή ουρά pop-up, συμβατό με το middleware διακώδευσης server-side του framework `hix` και την ενεργή επαλήθευση `reqCap`.

- Πρόσδεση: `Captcha(dom, onSubmit, opt_li?)` επιστρέφει συνάρτηση αποσύνδεσης. Μέσω αιτήματος `POST` στο `CAP_PATH` (προεπιλογή: `/captcha`) ανακτήστε πλαίσιο `Challenge`· μετά την ολοκλήρωση των κλικ, κωδικοποίηση `(Seed, Vec<(u16, u16)>)` και κλήση `onSubmit(frame, signal)`: επιστροφή `Uint8Array` → ανανέωση challenge στην ίδια θέση, επιστροφή `false` → επαναλαβή challenge, επιστροφή `true` ή `undefined` → κατάσταση ολοκλήρωσης και ενεργοποίηση `CAP_DONE`
- Pop-up: `captchaOpen(onSubmit, opt_li?)` εκτελεί το CAPTCHA σε pop-up στυλ γυαλιού και μεταδίδει διαφανώς `onSubmit`. Ολοκλήρωση επιστρέφει `true`, κλείσιμο pop-up ή διακοπή εξωτερικού `CAP_SIGNAL` επιστρέφει `undefined`
- Ενσωμάτωση: `captchaSolver(opt_li?)` επιστρέφει `[handler, abort]` FIFO σειριακό επεξεργαστή pop-up· ο `captchaSolve` είναι η προεπιλεγμένη instance και μπορεί να περαστεί απευθείας στο `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Ταυτόχρονη ενεργοποίηση πολλαπλών αιτημάτων CAPTCHA → τα pop-up εμφανίζονται εντός σειράς first-come, first-served· πρόσκληση που αναμένει στην ουρά και διακόπτεται από `AbortSignal` εξάγεται άμεσα χωρίς διακοπή του τρέχοντος pop-up· διακοπή της τρέχουσας ενεργής πρόσκλησης ή κλείσιμο pop-up μετακινείται στο επόμενο στοιχείο αναμονής
- Κωδικοποίηση/αποκωδικοποίηση: `js/codec.js` επαναχρησιμοποιεί τις εξαγωγές `challengeDecode` και `clickEncode` από `@i18n.site/icode`, οι συντεταγμένες μεταδίδονται απευθείας ως πίνακας αριθμών

## Σταθερές επιλογών (`[[κλειδί, τιμή], ...]`)

- `CAP_PATH`: μονοπάτι ή διεύθυνση `POST` για ανάκτηση challenge frame, προεπιλογή `/captcha`
- `CAP_CHALLENGE`: προαιρετικό binary challenge frame `Uint8Array` προκατάρτισης, σε αποτυχία ανάλυσης αυτόματη επιστροφή στο `CAP_PATH`
- `CAP_DOM`: προαιρετικός κόμβος container για πρόσδεση pop-up
- `CAP_SIGNAL`: προαιρετικό `AbortSignal`, η διακοπή κλείνει το pop-up και ακυρώνει τα αιτήματα σε εξέλιξη
- `CAP_DONE`: προαιρετικό callback ολοκλήρωσης, ενεργοποιείται μετά τη λήξη εμφάνισης κατάστασης επιτυχίας
- `SOLVER_FN` / `SOLVER_ABORT`: σταθερές δείκτη tuple που επιστρέφει `captchaSolver()`
