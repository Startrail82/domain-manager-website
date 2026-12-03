# Feed-integratie

De bron van waarheid voor prijzen, promo's en status is de feed van de app. Het contract staat in `docs/publieke-feed.md` van de app-repo. Kopieer dat bestand als `docs/contract-publieke-feed.md` in deze repo en houd beide gelijk. Wijzigingen gaan altijd eerst naar de app.

## Drie lagen, zodat de site altijd klopt en nooit leeg is

1. **Build-time (basis)**: bij elke build haalt een klein script de feed op en schrijft een JSON-bestand naar `src/data/feed.json`. Pagina's worden daarmee gegenereerd. Slaagt het ophalen niet, dan behoudt het script het laatst bekende `feed.json` uit de repo en de build slaagt toch. De build faalt wel luid als het bestand ouder dan 14 dagen is.
2. **Rebuild bij wijziging**: de app stuurt bij een prijswijziging of een gestarte of gestopte promo een melding (`repository_dispatch` naar GitHub Actions), waarna de site automatisch opnieuw gebouwd en uitgerold wordt. Daarnaast draait er een geplande build, elke nacht. Zo is de site binnen enkele minuten bij.
3. **Runtime (verfrissing in de browser)**: een kleine Astro-island (client:visible) haalt `/prijzen` en `/promoties` live op en overschrijft de ingebouwde waarden, zodat een bezoeker nooit een verouderde prijs ziet. Schiet het ophalen mis, dan blijven de ingebouwde waarden staan. De aftelklok van een promo rekent op de `ends_at` uit de feed.

Waarom drie lagen: de statische pagina is snel en goed voor SEO, de rebuild houdt de basis actueel, en de runtime-verfrissing garandeert dat een actieprijs op het juiste moment begint of stopt.

## Componenten

| Component | Gebruik | Bron |
| --- | --- | --- |
| `PriceTable` | Prijzenpagina, volledige lijst, sorteerbaar op extensie | `/prijzen` |
| `PriceFrom` | "Vanaf X euro" op de home | `/prijzen` |
| `TldPrice` | Prijs van een extensie in lopende tekst | `/prijzen` |
| `PromoBlock` | Uitgelichte actie met prijs, label en einddatum | `/promoties` |
| `CountdownBanner` | Banner bovenaan met aftelling tijdens een actie | `/promoties` |
| `StatusBadge` | Groen of rood bolletje | `/status` |

Regels voor de componenten:
- Een prijs wordt getoond als `incl_btw` voor consumenten. `excl_btw` komt in een kleine regel eronder ("excl. BTW: ...") en een knop wisselt de weergave als dat later gewenst is.
- Bedragen in het Nederlandse formaat (komma als decimaalteken) in `nl`, en met punt in `en`. Gebruik `Intl.NumberFormat`.
- Een actieprijs staat altijd naast de gewone prijs en de verlengprijs.
- Geen promo's aanwezig: het blok verdwijnt netjes, zonder lege ruimte.
- Nooit op de site rekenen met BTW, marges of afrondingen.

## Wat de app moet doen voor deze site (opnemen in de app-briefing)

- CORS: de feed moet `Access-Control-Allow-Origin` toestaan voor de domeinen van de site (productie en voorbeeld-omgeving).
- Een uitgaande melding naar GitHub (`repository_dispatch`, event `feed-changed`) bij wijziging van prijzen of promo's, met een token met enkel dat recht. Beperk de frequentie (bv. maximaal een keer per 5 minuten, samenvoegen).
- Caching zoals beschreven in het contract.

## Kennisbank en feed

Kennisbankartikelen zijn gewone markdown en gebruiken `TldPrice` of `PriceFrom` waar nodig. Geen vaste prijzen in de tekst.
