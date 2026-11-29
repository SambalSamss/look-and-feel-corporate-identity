  /* Onthoud de gekozen modus (licht/donker); zonder keuze volgt de site het systeem */
 try { const t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
