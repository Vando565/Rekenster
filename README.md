# Rekenster

Rekenapp voor Alice (1e leerjaar). Eén webpagina, installeerbaar als app, werkt offline.

- **Oefeningen:** flitsbeelden, splitshuisjes, erbij en eraf, ontbrekend getal,
  getallenlijn, dubbels, sommenrace, rekenkaart op tijd.
- **Getalbeelden** volgen de kwadraatkaart van school: 5 = 4+1, 6 = 4+2, 7 = 4+3,
  8 = 4+4, 9 = 4+4+1, 10 = 4+4+2.
- **Beloning:** sterren → studio met schmink, make-up, nagels, haar, kleren,
  sieraden, achtergronden en een kleurenatelier om zelf kleuren te mengen.
- **Ouderpagina** achter een maaltafelvraag: statistieken, moeilijke sommen,
  weekgrafiek, instellingen, sterren bijgeven, bewaarcode.

## Een update uitrollen
1. `./bouw.sh` — voegt de delen in `parts/` samen tot `index.html`.
2. Op github.com → **Add file → Upload files** → nieuwe `index.html` → **Commit changes**.
   De bestandsnaam moet exact `index.html` blijven.
3. Alleen als iconen of manifest wijzigen: ook `VERSIE` in `sw.js` ophogen.
