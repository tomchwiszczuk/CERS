# CERS Multi Asset Fund

Aktualna podstrona demonstracyjna CERS: opis funduszu, panel ryzyka 5/7, wykres z filtrami, tabela zwrotów, PDF-y i karty pozostałych funduszy. Nagłówek, stopka, fonty i style bazują na zaakceptowanej stronie Employers.

Osobny wariant `/index2.html` zachowuje tę samą treść i układ, ale sekcja wyników ma jasnoniebieskie tło `#EDF7FD`, białe karty, granatowe teksty i linię wykresu `#182D84` oraz zielone wypełnienie `#B9D125`. Jego dodatkowe style znajdują się w `src/assets/fund-page-light.css`. Wersja podstawowa `/` pozostaje bez zmian.

## Uruchomienie lokalne

Wymagany Node.js 22 lub nowszy; zalecany Node.js 24. Projekt nie wymaga instalowania paczek npm.

```sh
npm run build
npm start
```

Otwórz `http://127.0.0.1:4173/`. W ZIP-ie jest także gotowy folder `dist/`; można go od razu udostępnić przez zwykły serwer HTTP. Bezpośrednie otwieranie HTML przez `file://` nie obsługuje poprawnie modułów i ścieżek zasobów.

## Wgranie na GitHub

1. Utwórz repozytorium i wgraj zawartość tego folderu, łącznie z `.github`, `.gitignore` i `.gitattributes`.
2. Do pracy nad kodem używaj folderu `src/` i generatora w `scripts/build.mjs`.
3. Po zmianach uruchom `npm run build` i dodaj do commita zaktualizowany `dist/`.

Paczka nie zawiera historii Git, konfiguracji Sites ani materiałów kontrolnych z procesu przygotowania strony.

## Opcjonalna publikacja przez GitHub Pages

W repozytorium wybierz **Settings → Pages → Source: GitHub Actions**, a następnie **Actions → Publish GitHub Pages → Run workflow**. Workflow jest uruchamiany ręcznie; samo wgranie plików nie rozpoczyna publikacji.

Konfiguracja pobiera bazową ścieżkę repozytorium i dopasowuje adresy plików. Obsługuje także adresy typu `https://uzytkownik.github.io/nazwa-repo/`. Nie wymaga ręcznego dodawania tokenów.

Dokumentacja: [GitHub Pages — custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Podgląd takiej ścieżki lokalnie:

```sh
npm run build -- --base-path /nazwa-repo/
npm start -- --base-path /nazwa-repo/
```

Po powrocie do zwykłego adresu lokalnego ponownie wykonaj `npm run build` i `npm start` bez dodatkowych argumentów.

## Edycja

| Element | Plik |
| --- | --- |
| Treści funduszu, wyniki okresowe, data, metadane PDF-ów i inne fundusze | `src/content.js` |
| Układ i stałe etykiety strony; źródła pięciu ikon SVG | `scripts/build.mjs` |
| Dodatkowe style podstrony, kolory i wykres | `src/fund-page.css` |
| Obsługa filtrów, podpowiedzi i klawiatury na wykresie | `src/fund-page.js` |
| Ilustracyjny szereg danych i obliczenia wykresu | `src/chart-model.js` |
| Dokumenty do pobrania | `src/assets/documents/` |
| Oryginalny nagłówek, stopka i bazowy szablon CERS | `src/employers/index.html` |
| Oryginalne zasoby i ich adresy źródłowe | `src/assets/mirror/`, `reference/mirror-assets.json` |

Po podmianie PDF-u zaktualizuj również nazwę, datę i rozmiar dokumentu w `src/content.js`. Dane opisowe i ostrzeżenia powinny być przeglądane razem z nową wersją factsheetu.

## Stan projektu

- Sekcja wyników: granat `#182D84`; cztery boxy bez obramowań, z tłem `#13246A` i liczbami `#B9D125`.
- Wykres: białe tło, linia `#13246A`, pełne wypełnienie `#B9D125`.
- Tabela Returns: bez osobnego boxa i borderów; nagłówek tabeli `#13246A`.
- Fund at a glance: jasnoniebieskie tło `#EDF7FD`; panel ryzyka bez cienia, z kolorową skalą i zaznaczonym 5/7.
- Wykres korzysta z **oznaczonych danych demonstracyjnych**. Karty i tabela przedstawiają dostarczone wyniki z 30 czerwca 2026.
- Menu zachowuje adresy oryginalnego serwisu CERS. Projekt obejmuje podstronę funduszu i bazową kopię Employers, a nie cały serwis.
- Zachowano `noindex, nofollow`, ponieważ jest to demonstracja do oceny klienta.

## Weryfikacja

```sh
npm run build
npm test
```

Testy sprawdzają zakresy dat, normalizację danych i geometrię wykresu. Gotowe strony są dostępne pod `/`, `/investments/our-funds/multi-asset/` oraz `/employers/`.

## Zasoby

Paczka zachowuje oryginalne fonty, znaki, obrazy, PDF-y i biblioteki wykorzystane w projekcie. Ich istniejące prawa i informacje licencyjne pozostają przy tych zasobach; nie nadano całemu repozytorium nowej licencji open source. Trzy historyczne odnośniki do ikon chevron w szablonie CERS zwracają 404 także w oryginale i pozostają zgodne z bazowym szablonem.
