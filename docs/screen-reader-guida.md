# Guida alla verifica con Orca

Serve a compilare `screen-reader-checklist.md`. Un test automatico non sostituisce l'ascolto: i risultati li scrive solo chi ha ascoltato.

## Preparazione

- Firefox + Orca su Linux (in GNOME si attiva con `Super+Alt+S`). Sessione di prova breve: 5 minuti per componente.
- Pagine da usare: le storie di Storybook (`npm run storybook`, porta 6006) oppure il CRM, che usa questi componenti in contesto reale. Una sola prova per componente basta; se qualcosa non torna, annota in quale delle due.
- Chiudi gli altri programmi che parlano. Velocità di Orca come sei abituato: non rallentarla per «sentire meglio».
- Per ogni punto segna **ok**, **no** o **dubbio**, e scrivi cosa hai sentito davvero, anche se è «niente». Non riportare ciò che ti aspetti: riporta ciò che senti.

## Cosa annotare alla fine

Aggiorna la riga del componente in `screen-reader-checklist.md`: colonna Orca (`ok`, `problemi`), data e una nota breve nella colonna finale. Un problema trovato vale più di un «ok»: aprilo come attività, non correggerlo a memoria.

## 1. DataTable (CRM: Aziende; Storybook: Components/DataTable)

- [ ] Arrivando sulla tabella con Tab senti la didascalia e il ruolo di regione/tabella.
- [ ] Con la navigazione tabellare di Orca (`Ctrl+Alt+frecce`) senti, per ogni cella, l'intestazione della colonna.
- [ ] Sull'intestazione ordinabile senti che è un pulsante. Premi Invio: senti la direzione («ascendente»/«discendente»).
- [ ] Cambiando ordinamento senti l'annuncio e non si perde il punto in cui eri.
- [ ] Nelle celle con link (colonna con `render`) il link è letto con il suo testo, una volta sola.

## 2. Modal (CRM: «Nuova azienda»)

- [ ] All'apertura senti il titolo e che è una finestra di dialogo.
- [ ] Tab resta dentro la finestra; lo sfondo non si raggiunge.
- [ ] Escape chiude e il focus torna al pulsante che l'ha aperta (lo senti nominare).

## 3. Field e Select (nello stesso dialogo)

- [ ] Ogni campo è letto con la sua etichetta e il ruolo (campo di testo, elenco a discesa).
- [ ] Un campo obbligatorio è annunciato come obbligatorio.
- [ ] Nel `Select` senti l'opzione corrente e, spostandoti con le frecce, le altre.
- [ ] Provoca un errore (per esempio svuota un campo obbligatorio): l'errore è annunciato quando compare, una volta sola, e il campo risulta non valido.

## 4. Tabs (CRM: pagina di un'azienda)

- [ ] Senti il nome del tab, la posizione («1 di 3») e se è selezionato.
- [ ] Le frecce spostano tra i tab; Invio/Spazio attiva (modalità manuale).
- [ ] Dopo l'attivazione, il contenuto del pannello è raggiungibile subito con Tab.

## 5. Card, StatTile, LineChart (CRM: Dashboard e Analytics)

- [ ] **Card**: i titoli sono letti come intestazioni di secondo livello (con `H` di Orca ci arrivi in ordine, senza salti).
- [ ] **StatTile**: etichetta, valore e contesto sono letti come un'unica coppia, non come tre frasi scollegate.
- [ ] **LineChart**: senti titolo e riepilogo; il disegno non viene letto (niente «gruppo», «immagine» o numeri a caso).
- [ ] **LineChart**: apri «Mostra la tabella dei dati» con Invio e leggi la tabella con la navigazione tabellare.
