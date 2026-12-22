# Rekenster

Rekenapp voor kinderen uit het 1e leerjaar. Eén webpagina, installeerbaar als app,
werkt offline.

- **Oefeningen:** flitsbeelden, splitshuisjes, erbij en eraf, welk getal mist,
  getallenlijn met een gat, sommenrace.
- **Getalbeelden** volgen de kwadraatkaart van school: 5 = 4+1, 6 = 4+2, 7 = 4+3,
  8 = 4+4, 9 = 4+4+1, 10 = 4+4+2.
- **Drie beloningswerelden**, te kiezen bij de eerste start en te wisselen in de
  ouderpagina: de **studio** (roze: schmink, nagels, haar, kleren), de
  **monsterwerkplaats** (blauw: lijf, ogen, horens, vleugels, vacht) en de
  **raketbasis** (groen: neus, romp, vinnen, boosters, stickers, met lancering).
  De rekenoefeningen zijn in alle drie dezelfde; alleen de beloning verschilt.
- **Ouderpagina** achter een maaltafelvraag: statistieken, moeilijke sommen,
  weekgrafiek, sprongen van de getallenlijn, wereldkeuze, instellingen, sterren
  bijgeven, bewaarcode.

## Bestanden
`index.html` is de hele app. Daarnaast horen `manifest.webmanifest`, `sw.js`,
`teller.js`, `icon.svg`, `icon-192.png`, `icon-512.png` en
`icon-maskable-512.png` náást index.html te staan, anders toont de
geïnstalleerde app een letter in plaats van het logo. De bron van de app staat
in `parts/`.

`teller.js` is de bezoekersteller (GoatCounter, dashboard op
`vando565.goatcounter.com`). Cookieloos, geen persoonsgegevens. Jezelf
uitsluiten: open de app één keer met `#toggle-goatcounter` achter het adres,
per browser.

## Een update uitrollen
1. `./bouw.sh` — voegt de delen in `parts/` samen tot `index.html`.
2. Op github.com → **Add file → Upload files** → de gewijzigde bestanden →
   **Commit changes**. De bestandsnaam moet exact `index.html` blijven.
3. Alleen als iconen of manifest wijzigen: ook `VERSIE` in `sw.js` ophogen.
   (Staat nu op `rekenster-6`.)
