# Blok 2 - Feed en componenten

Bronnen: docs/feed-integratie.md, docs/contract-publieke-feed.md (kopie van het contract in het appproject)

1. Script `scripts/fetch-feed.mjs` dat de feed ophaalt en `src/data/feed.json` schrijft, met vangnet naar het laatst bekende bestand en een luide fout als het ouder is dan 14 dagen.
2. Componenten PriceTable, PriceFrom, TldPrice, PromoBlock, CountdownBanner, StatusBadge, met live verversing in de browser.
3. Weergave van bedragen met `Intl.NumberFormat` per taal.
