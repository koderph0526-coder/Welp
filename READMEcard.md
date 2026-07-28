# Card overview.

1. Need a design example: how will the finished card look? As an ex that is.
2. Create a data folder for all the cards = json, med fordeling til kort trekk
3. Fordeling av kort trekk: Ancestry, Community, Subclass and Domain.
4. Lag function i JS som henter informasjonen fra f.eks Community når etterspurt, -> Math.random(Comunity) ? og printer denne informasjonen til kortet. Vil den da være tilkoblet en spesifikk knapp per kort trekk? Knapp som kan trykkes på for å oppgi alle f.eks Ancestory ved klikk. NB! Alle Domain kort vil filtreres utifra hvilke Subclass man ender opp med...

- Note: kunne det vært lurt å sortere kort informasjonen i flere json's? F.eks Domain.json, Subclass.json osv?

# Ancesrty (18 Cards):

Clank, Drakona, Dwarf, Elf, Faerie, Fawn, Firbolg, Fungril, Galapa, Giant, Goblin, Halfling, Human, Infernis, Katari, Orc, Ribbit, Simiah

// possible needed inline style for bold text: "<span class=\"cardH4\">
//" Note!! Id name aC# = ancestryCard#, this to give the option for a more targetting system for domain when used with subclasses and further levels

# Community (9 Cards):

# Subclass (18 cards):

# Domain

- Mini cheat/empty code line for Domain cards: { "id": "dC", "name": "", "role": "Domain", "type": "", "category": "lvl1" }

Use attribute "describtion" : "add text from cards here"?

!!! NOTE to self! Bruk allCard.json til data, lag Fuske API, koble til "matte stykke" av async + event listener i MainScript, send så videre til separate js (f.ex Ancestry.js) for separat styling mulighet :D
