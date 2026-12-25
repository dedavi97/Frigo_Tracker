# Frigo Tracker

App web (PWA) per tenere traccia delle scadenze di frigo e dispensa tramite comando vocale, senza intelligenza artificiale nell'uso quotidiano.

## Come funziona

1. Apri l'app (da telefono o PC, tramite browser)
2. Tocca il pulsante "+" in basso, poi la scheda Vocale (predefinita) o Testo
3. Elenca cosa hai comprato, nel formato:
   `<prodotto> <giorno> <mese> [per <motivo>]`, separando più prodotti con "poi"/"e poi"/"quindi"/una virgola

   Esempio:
   > "yogurt diciotto marzo per la torta, poi salmone ventuno luglio"

4. L'app riconosce i prodotti (dalla voce o dal testo) e li mostra in una lista da controllare
5. Correggi eventuali errori direttamente nei campi, o tocca di nuovo il microfono/scrivi ancora per aggiungerne altri
   Sotto ogni riga compaiono i nomi già usati simili a quello riconosciuto, da toccare
6. Tocca "Salva tutto"

Puoi dettare più prodotti uguali in una volta sola con un numero all'inizio (es. "tre yogurt diciotto marzo"): compaiono subito come righe distinte nella lista da controllare, modificabili una per una.

I prodotti compaiono in home ordinati per scadenza, con un anello colorato che indica quanto manca (verde: tranquillo, ambra: entro 7 giorni, rosso: entro 2 giorni o scaduto). Prodotti con lo stesso nome esatto sono raggruppati in una sola card (espandibile al tocco). Se un prodotto dura meno una volta aperto, "Segna come aperto" nel dettaglio fa ricalcolare la scadenza mostrata sulla durata che indichi tu, invece di quella stampata sulla confezione.

Per prodotti senza una data stampata (es. verdura fresca), invece della data di' una durata approssimativa: "verdura tra una settimana", oppure giorni/settimane/mesi ed espressioni come "un paio di giorni" o "qualche giorno". Compare comunque con l'anello colorato come gli altri, con un'etichetta "Stima" a ricordarti che la data è approssimativa.

Eliminare o consumare un prodotto non lo cancella per sempre: resta nel filtro "Storico" per 30 giorni, con un tasto per ripristinarlo in caso di errore (per questo l'eliminazione non chiede conferma).

Nel dettaglio di un prodotto "aperto" o a scadenza stimata trovi un tasto "+7 giorni" per allungare la scadenza senza dover rifare i calcoli a mano. Per i prodotti "aperto" vedi anche da quanti giorni sono aperti (informazione discreta, solo nel dettaglio). Dalla schermata di aggiunta prodotto (pulsante "+" in basso) puoi impostare una "linea di consumo": una data oltre la quale, in home, compare una riga che separa cosa consumare con priorità (es. prima di partire per un viaggio) da tutto il resto — solo un promemoria visivo, non cambia colori o urgenza.

## Account e sincronizzazione (opzionale)

Tocca l'icona account nell'header per accedere con Google. Da loggato, i prodotti si sincronizzano automaticamente tra tutti i dispositivi collegati allo stesso account (via Firestore). Il login è facoltativo: senza accedere, l'app funziona esattamente come in locale, salvando solo nel browser corrente. Se hai già dati salvati in locale, al primo accesso viene chiesto cosa farne (caricarli online, lasciarli solo qui, o eliminarli); in caso di caricamento restano comunque anche in locale.

### Case condivise

Da loggato puoi creare una **casa condivisa** dalla schermata Account: un unico inventario per un massimo di 5 persone. Chi crea la casa ottiene un codice invito di 6 caratteri; gli altri lo inseriscono nella stessa schermata per entrare. Tutti i membri hanno permessi paritari (chiunque aggiunge/modifica/elimina qualsiasi prodotto) e i cambiamenti compaiono agli altri in tempo reale, senza ricaricare. Un contatore "N/5" mostra i posti liberi. Il creatore può rigenerare il codice (invalida il vecchio per nuove adesioni, i membri restano). La linea di consumo, dentro una casa, è condivisa tra tutti i membri. Si può abbandonare la casa in autonomia: il dispositivo che esce conserva una copia dei prodotti così com'erano all'uscita, che rientra tra i prodotti personali.

> Le regole di sicurezza Firestore per le case condivise sono in `firestore.rules` e vanno pubblicate a mano nella Console Firebase.

## Avvio in locale (Windows)

Doppio click su `run.bat`. Si apre un piccolo server locale e il browser su `http://localhost:8420`.
Serve Python installato (già presente su molte configurazioni Windows moderne, altrimenti scaricabile da python.org).

## Requisiti browser

Il riconoscimento vocale usa la Web Speech API. Funziona bene su Chrome (Android e desktop). Su iPhone/Safari il supporto è più limitato.

## Stato del progetto

Salvataggio dati: locale nel browser (localStorage) di default; con login Google opzionale, sync automatica multi-dispositivo (Firestore).

Limitazioni note:
1. Un solo contenitore generico (nessuna distinzione frigo/dispensa/freezer)
2. Notifiche solo visive nell'app (nessuna notifica push reale, anche ad app chiusa)
3. Il parsing è basato su regole, non su AI: può sbagliare con frasi complesse, per questo c'è sempre un passaggio di controllo prima di salvare

## Backlog (prossime iterazioni)

1. Notifiche push vere (anche ad app chiusa)
2. Luoghi configurabili (frigo, dispensa, freezer, altro)
3. Inventario live (tracciamento anche di ciò che esce, non solo entra)
4. Integrazione Google Calendar
5. Notifiche configurabili (quanti giorni prima avvisare)
6. Raggruppamento in lista: non unisce singolari/plurali dello stesso alimento (bassa priorità, attenuato dai suggerimenti in revisione)

Non più nel backlog: statistiche (scartate); interfaccia dedicata PC/telefono — il problema concreto (layout desktop rotto) è stato risolto nel restyle V2; un layout radicalmente diverso ottimizzato per lo spazio orizzontale resta una possibilità futura ma non è un punto attivo.

## Struttura del progetto

```
Frigo_Tracker/
  index.html                pagina principale
  css/style.css              stile (tema scuro)
  js/storage.js               salvataggio dati (localStorage o Firestore)
  js/speech.js                 riconoscimento vocale + parsing italiano
  js/suggerimenti.js            nomi e motivi già usati, proposti in revisione
  js/auth.js                    login Google (Firebase Authentication)
  js/firebase-config.js          configurazione progetto Firebase
  js/version.js                   numero di versione app
  js/app.js                        logica interfaccia
  manifest.json                    configurazione PWA
  service-worker.js                funzionamento offline base
  firestore.rules                  regole di sicurezza Firestore (da pubblicare a mano)
  icons/                            icone dell'app (icona.svg è l'originale)
  fonts/                            caratteri Baloo 2 e Nunito (licenza OFL)
  run.bat                            avvio rapido da Windows
```

## Changelog

- **v2.5.2** — Intestazione: motto sempre visibile e, sotto, versione e stato della sincronizzazione (la versione non è più in fondo alla lista). Esempio di nome della casa: "Casa Torino".
- **v2.5.1** — Virgola, punto e virgola e a capo scritti separano i prodotti anche dopo un motivo (prima il prodotto seguente finiva nel motivo). Casa condivisa: le modifiche non confermate dal server restano in `frigo_tracker_casa_in_attesa` e vengono reinviate alla riapertura; vince sempre la modifica più recente.
- **v2.5.0** — Nuova icona (sorgente `icons/icona.svg`, con versione "maskable" per Android). Testi più grandi e contrastati, pulsanti di almeno 44 px, "Salva modifiche" fisso in basso nel dettaglio, schermata di aggiunta che scorre tutta insieme con i pulsanti di salvataggio in vista, Account a riquadri, avvisi che non coprono più il "+", icona del calendario visibile sul tema scuro. Font inclusi nell'app (niente Google Fonts).
- **v2.4.0** — Suggerimenti di nomi e motivi già usati nella lista di revisione (`js/suggerimenti.js`, solo regole). Tasto indietro di Android: ogni schermata è un livello della cronologia (`apriSchermata`/`chiudiSchermata`). Bozze in memoria per la lista da confermare e per le modifiche nel dettaglio. Storico da 24 ore a 30 giorni, dal più recente, con "Ripristina" sulla card; tolta la conferma prima di eliminare. Stato della sincronizzazione sotto il nome dell'app e in Account.
- **v2.3.1** — Gli snapshot Firestore `fromCache` vengono ignorati (senza rete arrivavano vuoti: lista casa svuotata insieme alla copia locale, prompt "solo locali" errato). I prodotti lasciati "solo qui" restano visibili dopo gli aggiornamenti successivi. Il service worker elimina solo le proprie cache (prima cancellava anche quelle delle altre app sullo stesso dominio), non salva più le chiamate a Firestore e tiene offline anche icone e SDK Firebase. Foto profilo a tutto cerchio, con iniziale di riserva se non si carica.
- **v2.3.0** — Case condivise: inventario di gruppo fino a 5 membri, adesione tramite codice invito di 6 caratteri (mapping `codiciInvito/{codice}` → `case/{casaId}`), permessi paritari, lista membri visibile a tutti, nessuna attribuzione per-prodotto. Nuova modalità `'casa'` in `js/storage.js` con due listener realtime (documento casa + collezione prodotti); la casa è autoritativa (nessun merge, i prodotti personali in più si segnalano con `calcolaSoloLocali`). Linea di consumo condivisa a livello di casa (`case/{casaId}.lineaConsumo`) quando si è in una casa, solo `localStorage` altrimenti. Uscita: fotografia locale dei prodotti fusa nello storage personale, membership rimossa via `FieldValue.delete()`. Il creatore può rigenerare il codice (batch: elimina vecchio mapping, crea nuovo, aggiorna `case.codice`). Prompt "solo locali" esteso a 3 opzioni (aggiungi / lascia solo qui / elimina definitivamente), sia per la sync personale sia per l'adesione a una casa. Regole di sicurezza in `firestore.rules` (nuovo file). La sync personale resta invariata.
- **v2.2.0** — Nuovo pulsante "Duplica" nel dettaglio prodotto: crea una copia indipendente (nuovo id) con stessi nome/scadenza/acquisto/motivo/note, sempre attiva e mai "aperta" anche se l'originale lo era, con navigazione automatica al dettaglio del duplicato appena creato.
- **v2.1.4** — La sezione "Novità" in pagina aiuto includeva per errore solo i cambi di aspetto grafico: aggiunte le voci mancanti su quantità multiple e vocabolario esteso (v2.1.0) e sul fix "primo"/Primosale (v2.1.1); rinominata da "Novità di interfaccia" a "Novità" perché copre anche le nuove funzionalità, non solo il restyle.
- **v2.1.3** — La sezione "Novità di interfaccia" nella pagina aiuto ora elenca una voce per versione (invece di un elenco unico senza riferimento a quale versione), con solo le novità che l'utente vede o usa davvero.
- **v2.1.2** — Annullata la compattazione della card prodotto in lista introdotta in v2.1.0 (il problema di spazio segnalato era nel dettaglio, non lì): tornata alla spaziatura precedente. Aggiunta in pagina aiuto una sezione dedicata alle sole novità di aspetto/interazione, separata dal changelog completo.
- **v2.1.1** — Corretto un falso positivo nel riconoscimento delle quantità multiple: un nome prodotto che inizia per "primo" (es. "Primosale") non viene più letto come quantità 1 + il resto del nome.
- **v2.1.0** — Riconoscimento di quantità multiple a voce/testo ("tre yogurt 16 ottobre" → 3 prodotti distinti, subito modificabili singolarmente). Vocabolario esteso per le scadenze stimate (mesi, "un paio di", "qualche", "e mezza" con arrotondamento sempre per eccesso). Prodotti con lo stesso nome raggruppati in una sola card in lista (espandibile al tocco), card più compatta. Pagina aiuto riorganizzata ad accordion.
- **v2.0.3** — Logo nell'header ora mostra la vera icona dell'app invece delle lettere "FT"; allineati ai nuovi colori anche `theme-color` e i colori del manifest PWA, rimasti alla palette precedente.
- **v2.0.2** — Pagina aiuto riordinata (l'introduzione era finita in fondo per errore) e ampliata con sezioni dedicate per filtri, prodotto "aperto"/scadenza stimata, storico e account, prima solo accennate in un elenco puntato finale.
- **v2.0.1** — Aggiunta l'icona dell'app (`icons/icon-192.png`, `icons/icon-512.png`): frigo a contorno neon verde con una foglia, prima mancante (installazione PWA senza icona propria).
- **v2.0.0** — Restyle grafico: font Baloo 2 + Nunito, palette più satura, header senza pulsanti microfono/testo/pillola account (sostituiti da un avatar account e da un pulsante "+" flottante in basso, unico punto di ingresso per aggiungere un prodotto). Corretto un bug di layout presente da sempre su desktop (header e lista non si impilavano correttamente).
- **v1.5.6** — Pagina aiuto e changelog allineati alle funzionalità delle versioni precedenti (+7 giorni, età apertura, redesign a schede), mancavano dai testi.
- **v1.5.5** — Schermata di aggiunta prodotto riorganizzata a schede (Vocale/Testo/Linea consumo, un pannello alla volta) invece di tutto impilato: meno affollata, la lista di revisione si vede meglio.
- **v1.5.4** — La linea di consumo si imposta ora dalla schermata di aggiunta prodotto invece che dalla pagina aiuto.
- **v1.5.3** — Tasto "+7 giorni" per prodotti "aperto" e a scadenza stimata (allunga la scadenza senza ricalcolare a mano). Riga discreta "Aperto da N giorni" nel dettaglio. Nuova "linea di consumo": data impostabile dalla pagina aiuto, separa in home cosa consumare con priorità da tutto il resto (solo visivo).
- **v1.5.2** — Prodotti senza data stampata (es. verdura): scadenza stimata dicendo "tra N giorni/settimane" invece di una data esatta, riconosciuta anche a voce/testo.
- **v1.5.1** — "Segna come aperto" precompila 7 giorni di default. Il prompt di sincronizzazione mostra i prodotti trovati solo in locale invece di chiedere conferma alla cieca.
- **v1.5.0** — Sync robusta tra Firestore e dati locali: al login non si perdono più prodotti aggiunti offline o su un dispositivo non ancora sincronizzato; conflitti risolti automaticamente in base a chi ha la modifica più recente.
- **v1.4.0** — Prodotto "aperto": indichi quanti giorni dura una volta aperto, la scadenza mostrata (colore, ordinamento) si aggiorna di conseguenza, quella originale resta comunque salvata.
- **v1.3.0** — Storico di prodotti eliminati/consumati, con possibilità di ripristino entro 24 ore.
- **v1.2.0** — Pagina aiuto in app (icona "?"); aggiunta prodotti anche scrivendo, non solo a voce.
- **v1.1.4** — Toccare di nuovo il microfono con una lista già riconosciuta ora aggiunge invece di sostituire; aggiunto un tasto "Cancella tutto"; risolti blocchi occasionali del microfono dopo pause lunghe.
- **v1.1.3** — Il parser riconosce "primo" del mese (non solo "uno"); non lascia più articoli (il/lo/la/i/gli/le) attaccati al nome del prodotto.
- **v1.1.2** — Messaggio d'errore di login più chiaro in caso di problemi.
- **v1.1.1** — Login opzionale con Google e sincronizzazione multi-dispositivo (Firestore); dati locali esistenti migrabili al primo accesso.
- **v1.0.5** — Più modi naturali per separare i prodotti a voce ("e poi", "poi anche", "e quindi", oltre a "poi"/"quindi"/virgola).
- **v1.0.4** — Risolto un bug che duplicava a valanga il testo dettato su Android (bug noto dell'ascolto continuo del browser).
- **v1.0.3** — Risolto un bug che bloccava gli aggiornamenti sui dispositivi già installati (cache del service worker rimasta vecchia); aggiunto il numero di versione visibile in fondo alla pagina.
- **Prime versioni** — Risolti i percorsi CSS/JS rotti (il sito appariva senza stile e il microfono non rispondeva) e una prima duplicazione del testo dettato.
