// Applica la livrea salvata prima del primo disegno, per evitare il lampo di colore.
// File esterno (non inline) per rispettare la Content-Security-Policy.
try {
  document.documentElement.dataset.theme =
    localStorage.getItem("livrea") === "vi" ? "vi" : "rosso";
} catch {
  document.documentElement.dataset.theme = "rosso";
}
