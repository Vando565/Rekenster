/* ============================================================
   Bezoekersteller — GoatCounter
   ------------------------------------------------------------
   Wat dit doet: één keer per keer dat de app geopend wordt een
   pingje sturen naar het dashboard op https://vando565.goatcounter.com/
   Geen cookies, geen persoonsgegevens, geen account voor de kinderen.

   In een andere app gebruiken? Twee handelingen:
     1. dit bestand ernaast zetten;
     2. vóór </body> deze regel toevoegen:
        <script src="teller.js"></script>
   De code hieronder blijft dezelfde; alle apps komen in hetzelfde
   dashboard, elk op hun eigen pad.

   Jezelf niet meetellen? Open de app één keer met
   #toggle-goatcounter achter het adres, bijvoorbeeld
   https://vando565.github.io/Rekenster/#toggle-goatcounter
   Dat geldt per browser, dus doe het op elk toestel waarmee je test.

   Let op: Rekenster werkt offline. Wie de app zonder internet
   opent wordt niet geteld, dus de echte cijfers liggen wat hoger.
   ============================================================ */
(function(){
  var CODE = 'vando565';
  try{
    var s = document.createElement('script');
    s.async = true;
    s.src = '//gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
    document.head.appendChild(s);
  }catch(e){ /* zonder internet of met een blokkeerder: gewoon niets doen */ }
})();
