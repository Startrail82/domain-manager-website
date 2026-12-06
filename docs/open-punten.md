# Open punten

Bijgewerkt op 2026-12-03. Vink af en noteer de uitkomst zodra iets beslist is.

## Beslist
- Framework: Astro, statisch. Inhoud in markdown. Claude onderhoudt de pagina's mee (beslist door de eigenaar op 2026-12-03).
- Meertalig: nl en en.
- Hosting: statisch op Combell. Build in GitHub Actions.
- Feed uit de app is de enige bron voor prijzen en promo's.

## Nog te doen
- [ ] Merkbrainstorm: naam, domein, logo, kleuren, lettertypes. Daarna de tokens invullen.
- [ ] Hoofddomein en subdomein van de app vastleggen (site op het hoofddomein, app op bv. `mijn.merk.be`).
- [ ] Voorbeeld-omgeving kiezen voor pull requests (tijdelijke map op Combell, of een gratis statische host).
- [ ] SFTP of SSH-toegang tot de juiste map op Combell, met een aparte sleutel voor de uitrol.
- [ ] Analytics: geen, of cookieloos (bv. Plausible, Umami self-hosted)? Beslissing van de eigenaar.
- [ ] Startset kennisbankartikelen: nakijken welke onderwerpen als eerste.
- [ ] Teksten over registerregels per extensie pas schrijven nadat de regels bij Realtime Register bevestigd zijn.
- [ ] Beheerhandleiding `docs/beheer.md` bij de eerste oplevering.
- [ ] App-kant: CORS op de feed en de `repository_dispatch`-melding naar GitHub (staat in de app-briefing).

## Toegevoegd op 2026-12-06
- [ ] Listmonk: publieke inschrijfpagina bereikbaar maken voor de site, lijst en afzenderadres kiezen (app, blok 8).
- [ ] Combell: autogit of SFTP voor de uitrol van de statische site.
- [ ] Welke van de 18 extensies Realtime Register aanbiedt (de prijzenpagina volgt de feed).
