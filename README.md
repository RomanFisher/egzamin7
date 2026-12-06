# Egzamin · semestr 7 (PWO, .NET, Java, Salesforce)

Statyczna aplikacja do nauki: pigułki wiedzy, test, fiszki, symulacja egzaminu, powtórka błędów, wyszukiwarka. PL (domyślnie) / UA. Responsywna (telefon, tablet, laptop); motyw ciemny domyślnie, przełącznik na jasny (☀/☾).
Brak backendu – postęp zapisuje się w localStorage przeglądarki.

## Publikacja na GitHub Pages
1. Utwórz repozytorium (np. `egzamin7`) i wgraj wszystkie pliki z tego folderu do gałęzi `main` (katalog główny).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
3. Po ~1 min strona działa pod `https://<login>.github.io/egzamin7/`.

Lokalnie wystarczy otworzyć `index.html` (dane są w `data.js`, bez serwera).

## Dane
`data.js` jest generowane z bazy pytań (`window.DATA`). Pytania egzaminacyjne są przepisane jako tekst; skany i oryginalne wykłady nie są publikowane.
Znaczniki: „z wykładu” – odpowiedź potwierdzona slajdem; „źródło zewn.” – brak w wykładzie, podany link; „sporne” – klucz niepewny, opisany w uwadze; „treningowe” – pytania własne (Salesforce).
