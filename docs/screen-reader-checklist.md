# Verifica con screen reader

Da compilare a mano: i test automatici non la sostituiscono. Passi da seguire con Orca: [screen-reader-guida.md](screen-reader-guida.md). NVDA con Firefox o Chrome su Windows; Orca con Firefox su Linux.

| Componente | Cosa ascoltare | NVDA | Orca | Data e note |
|---|---|---|---|---|
| Combobox | Nome, stato aperto/chiuso, opzione attiva, numero di risultati, opzione disabilitata | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Menu | Nome del bottone, menu aperto/chiuso, voce attiva, voce disabilitata | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Modal | Titolo e descrizione all'apertura, focus alla chiusura | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: titolo e descrizione, focus nella finestra, Escape |
| Tabs | Nome del tab, posizione, selezionato, contenuto del pannello | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: nome, posizione, selezionata, frecce, contenuto del pannello |
| DataTable | Didascalia, intestazioni, direzione di ordinamento, righe selezionate | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: didascalia, intestazioni, ordinamento, link, selezione righe |
| BarChart | Titolo, riepilogo, apertura e lettura della tabella | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| LineChart | Titolo, riepilogo, apertura e lettura della tabella; il disegno non deve essere letto | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: titolo, riepilogo, tabella dati, disegno non letto |
| Accordion | Stato espanso, intestazione, regione | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Tooltip | Descrizione al focus, chiusura con Escape | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Toast | Annuncio di stato ed errore senza spostare il focus | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Alert | Titolo e testo, gravità comprensibile senza colore; con `live` annuncio immediato all'inserimento | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| AlertDialog | Ruolo di avviso, titolo e descrizione all'apertura, focus su Annulla, sfondo non esplorabile, focus alla chiusura | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Avatar | Nome dell'immagine, con foto e con iniziali, letto una sola volta | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Badge | Testo letto nel contesto, stato comprensibile senza colore | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Breadcrumb | Nome della navigazione, numero di voci, pagina corrente, separatori non letti | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Button | Nome, ruolo, stato disabilitato; con `asChild` ruolo di link | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Card | Livello del titolo, ordine di lettura; variante interattiva: se viene presentata come azionabile | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: livello del titolo, variante interattiva letta come link |
| StatTile | Etichetta letta insieme al valore e al contesto, non come frammenti scollegati | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: etichetta, valore e contesto letti insieme |
| Checkbox | Nome, stato selezionato, non selezionato, parziale e disabilitato | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Drawer | Titolo e descrizione all'apertura, sfondo non esplorabile, focus alla chiusura | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Field | Etichetta, obbligatorio, suggerimento, non valido; annuncio dell'errore quando compare, senza doppioni | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: etichetta, obbligatorio, suggerimento, non valido, errore annunciato una volta |
| Input | Nome, tipo, valore, non valido | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Label | Nome del controllo collegato, asterisco non letto, obbligatorietà annunciata dal controllo | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Pagination | Nome della navigazione, pagina corrente, controllo non disponibile agli estremi, ellissi, cosa si sente dopo il cambio pagina | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Popover | Stato aperto/chiuso del bottone, nome del dialogo, raggiungibilità del contenuto, focus dopo Escape | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Progress | Nome, valore e massimo, stato indeterminato, aggiornamenti | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| RadioGroup | Nome del gruppo, opzione, posizione, selezione, disabilitata, obbligatorio | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Select | Nome, valore corrente, opzioni, non valido | da fare | ok | 2026-12-18, Orca 51.2 e Firefox, Storybook: nome, valore, opzioni, non valido |
| Skeleton | Nessun annuncio né elemento raggiungibile | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Spinner | Annuncio del testo di caricamento quando compare | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Switch | Nome, ruolo di interruttore, stato attivo/disattivo dopo Spazio e Invio, disabilitato | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| Textarea | Nome, multilinea, valore, non valido | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| ToolCall | Nome e cambio di stato, apertura di input e output | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| ApprovalGate | Titolo del gruppo, descrizione sui bottoni, decisione annunciata | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| StreamingText | Nessun annuncio durante il testo, uno solo alla fine | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| DiffViewer | Nome della regione, righe aggiunte e rimosse | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
| CostMeter | Valori, barra del budget, comparsa dell'avviso | da fare | ok | Orca: prova precedente, esito confermato il 2026-12-18 |
