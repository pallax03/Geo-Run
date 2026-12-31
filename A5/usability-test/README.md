# Test di usabilità di Geo-Run

Apri la scheda del partecipante e completa i campi tra parentesi graffe. I commenti indicano le opzioni. Lascia vuoti i dati mancanti e usa `0` quando non ci sono errori.

[Partecipante 1](partecipanti/01.tex), [Partecipante 2](partecipanti/02.tex), [Partecipante 3](partecipanti/03.tex), [Partecipante 4](partecipanti/04.tex)

Per aggiungere una persona copia [modello.tex](partecipanti/modello.tex) in `partecipanti/05.tex` e aggiungi `\input{partecipanti/05}` in [main.tex](main.tex) dopo l'ultima scheda.

Il PDF è pubblico. Inserisci solo dati anonimi e conserva i consensi firmati a parte.

## Durante la prova

Segui l'[introduzione](sezioni/01-introduzione.tex), poi le [tre attività](sezioni/02-attivita.tex). I commenti spiegano come preparare lo smartphone. Dopo ogni attività chiedi il [voto da 1 a 7](sezioni/03-valutazione.tex).

## Generare il PDF

In VS Code esegui "Build Usability Testing PDF (Docker)" e apri il [PDF](../../build/Geo-Run-Usability-Testing.pdf). Da terminale usa questo comando dalla cartella principale del progetto.

```sh
docker build --target usability --output type=local,dest=build .
```
