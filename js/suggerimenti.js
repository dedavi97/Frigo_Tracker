/* =========================================================
   Suggerimenti — nomi e motivi già usati, proposti nella lista di
   revisione prima del salvataggio. Solo regole scritte a mano e
   funzioni pure (nessun accesso a Storage o alla pagina).
   ========================================================= */

const Suggerimenti = {
  // Maiuscole, accenti e spazi doppi non fanno differenza nel confronto.
  chiave(testo) {
    return (testo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  },

  // Quante lettere vanno cambiate, aggiunte o tolte per passare da a a b.
  distanza(a, b) {
    let riga = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const nuova = [i];
      for (let j = 1; j <= b.length; j++) {
        nuova[j] = Math.min(riga[j] + 1, nuova[j - 1] + 1, riga[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      riga = nuova;
    }
    return riga[b.length];
  },

  // 0 = per nulla simili, più alto = più simili.
  _somiglianza(scritto, usato) {
    if (usato.startsWith(scritto)) return 4;                       // "yog" → "yogurt greco"
    if (scritto.length >= 3 && usato.includes(' ' + scritto)) return 3; // "greco" → "yogurt greco"
    if (scritto.startsWith(usato + ' ')) return 2;                 // "latte fresco" → "latte"
    const tolleranza = scritto.length >= 7 ? 2 : scritto.length >= 4 ? 1 : 0;
    if (tolleranza && this.distanza(scritto, usato) <= tolleranza) return 3; // "mela" → "mele"
    return 0;
  },

  // Dai testi già usati (ripetizioni comprese) sceglie quelli da proporre:
  // prima i più simili, poi i più frequenti. Senza nulla di scritto, i più usati.
  trova(usati, scritto, quanti = 3) {
    const cercato = this.chiave(scritto);
    const voci = new Map();
    usati.forEach(testo => {
      const k = this.chiave(testo);
      if (!k || k === cercato) return;
      if (!voci.has(k)) voci.set(k, { testo: testo.trim(), volte: 0 });
      voci.get(k).volte++;
    });
    return Array.from(voci, ([k, v]) => ({ ...v, punti: cercato ? this._somiglianza(cercato, k) : 1 }))
      .filter(v => v.punti > 0)
      .sort((a, b) => b.punti - a.punti || b.volte - a.volte || a.testo.localeCompare(b.testo))
      .slice(0, quanti)
      .map(v => v.testo);
  }
};
