# Project: domeinverkoop-website (publieke site, werknaam, merknaam volgt)

Dit is de publieke marketingsite van de domeinverkoopdienst. De site is statisch, gebouwd met Astro. Alle bestel-, klant- en betaalfunctionaliteit zit in de aparte app (zie het project `domeinverkoop-app`). Deze site toont enkel informatie en stuurt bezoekers door naar de app.

Lees eerst `docs/scope-en-paginas.md` en `docs/feed-integratie.md`.

## Beslissingen

- Framework: Astro (statische uitvoer), TypeScript, officiele Astro-integraties (sitemap, i18n-routing, content collections). Geen zware extra frameworks.
- Inhoud: markdown en data-bestanden in de repo. Claude onderhoudt pagina's en teksten mee met Bram via Claude Code. Er is dus geen visuele pagina-bouwer en geen CMS. Dat is een bewuste keuze van de eigenaar.
- Talen: Nederlands en Engels vanaf dag 1 (Astro i18n-routing, `/nl/...` en `/en/...`).
- Hosting: statische bestanden op Combell (gedeelde hosting). Build gebeurt buiten Combell, in GitHub Actions, en de uitvoer wordt via SFTP of rsync over SSH geupload.
- Prijzen en promo's komen uit de publieke feed van de app (`docs/feed-integratie.md`). De site rekent zelf nooit prijzen, marges of BTW uit.
- Zoeken in de kennisbank: Pagefind (statisch, standaard Astro-aanpak).
- Geen trackers of cookies standaard. Analytics enkel cookieloos en privacyvriendelijk, na akkoord van de eigenaar (zie `docs/open-punten.md`).

## Grenzen met de app

| Onderwerp | Waar |
| --- | --- |
| Domeinzoeker, bestellen, account, DNS, betalen | App (`mijn.merk.be`) |
| Juridische teksten (voorwaarden, privacy, cookies) | App is de enige bron. De site linkt ernaar |
| Contactformulier en tickets | App. De site linkt naar het contactformulier in de app |
| Prijzen, promo's, status | App-feed. De site toont ze |
| Kennisbank, uitleg, marketingpagina's, blog | Deze site |

De zoekbalk op de site is een gewoon formulier met `GET` naar `https://mijn.merk.be/zoeken?q=...`. Er draait geen eigen zoeklogica op de site.

## Werkafspraken met de eigenaar

- Antwoord in het Nederlands, informeel ("je").
- Gebruik overal enkel het gewone streepje "-". Nooit een em-dash of en-dash, ook niet in teksten, code of commits.
- Scripts die hij zelf uitvoert: enkel ASCII (geen accenten, speciale tekens of typografische aanhalingstekens, ook niet in commentaar of uitvoer). Scripts tonen stap voor stap wat ze doen.
- Standaardoplossingen en officiele Astro-integraties, geen eigen scripts waar een standaardmechanisme bestaat. Houd eigen code klein en leesbaar. Schrijf een korte `docs/beheer.md` die meegroeit.
- Stel enkel vragen die echt nodig zijn, een per bericht. Vat zijn vraag niet samen. Begin met schrijven van inhoud pas wanneer de opdracht duidelijk is.
- Prijzen in euro, voor particulieren incl. BTW (komt zo uit de feed).
- Commando's die hij moet uitvoeren: in een codeblok, op een eigen regel.

## Inhoud onderhouden

- Pagina's staan in `src/content/` per taal. Wijzigingen gaan via een commit of pull request, nooit rechtstreeks op de server.
- Elke nieuwe pagina bestaat in beide talen, of krijgt een expliciete nota dat de vertaling volgt.
- Toon van de teksten: helder, direct, commercieel zonder overdrijving, geen jargon zonder uitleg. Doelgroep: particulieren en kleine bedrijven.

## Documenten

- `docs/scope-en-paginas.md` - paginastructuur en inhoud
- `docs/feed-integratie.md` - hoe de site de feed uit de app gebruikt
- `docs/techniek-en-deploy.md` - projectopzet, build en uitrol
- `docs/huisstijl-en-juridisch.md` - huisstijl, links naar juridische teksten, SEO
- `docs/open-punten.md` - wat nog beslist of bevestigd moet worden
