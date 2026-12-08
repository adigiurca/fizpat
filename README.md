# Fizpat LP — grile

Aplicație de învățat pentru lucrările practice de **Fiziopatologie** (Medicină Dentară, anul II, UMFT), în stilul testelor de pe Wayground.

- **Grile:** 233 de întrebări CS/CM, mai ales cazuri cu valori de interpretat, cu timp pe întrebare și explicații.
- **Fișe:** 169 de carduri cu valori normale, praguri și formule, pe capitole (carduri sau listă).
- **Greșeli:** întrebările greșite rămân de exersat până le nimerești de 2 ori la rând.
- **Focus și pauze:** cronometru 25/5 (sau 45/10, 50/10), pornește singur, cu ecran de pauză.
- Merge offline și se poate instala pe telefon („Adaugă pe ecranul principal”).

Conținutul e după *Îndreptar practic de fiziopatologie clinică* (Disciplina de Fiziopatologie, UMFT). Dacă materialele de pe Moodle au alte praguri, au prioritate cele de acolo.

## Publicare pe GitHub Pages

1. Creează un repo nou, de exemplu `fizpat-lp` (public).
2. Urcă toate fișierele din acest folder în rădăcina repo-ului (inclusiv `.nojekyll`).
3. **Settings → Pages → Build and deployment:** Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)` → **Save**.
4. După 1–2 minute aplicația e la `https://<utilizator>.github.io/fizpat-lp/`.

## Pe iPhone

Deschide linkul în Safari → butonul Share → **Adaugă pe ecranul principal**. Se deschide ca o aplicație și merge și fără internet după prima deschidere.

## Modificări

- Întrebările și fișele sunt în `data.js`:
  - `q(capitol, întrebare, [5 variante], "litere corecte", explicație)`: o literă = CS, mai multe = CM.
  - `c(capitol, față, verso)`
- După orice modificare, schimbă `VERSION` din `sw.js` (de exemplu `fizpat-lp-v2`), ca telefoanele să ia versiunea nouă.
- Progresul (greșelile) se păstrează în browser, separat pe fiecare dispozitiv.
