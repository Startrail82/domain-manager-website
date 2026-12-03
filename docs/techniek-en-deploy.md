# Techniek en uitrol

## Projectopzet

- Astro met TypeScript, statische uitvoer (`output: 'static'`).
- Officiele integraties: `@astrojs/sitemap`, `@astrojs/mdx` enkel als echt nodig, `astro-pagefind` (of Pagefind rechtstreeks na de build) voor zoeken.
- Styling: Tailwind CSS (officiele Astro-integratie) of gewone CSS met variabelen. Kies een van beide en houd het eenvoudig.
- i18n: ingebouwde Astro-routing, `nl` is standaard, `en` met prefix. Vertalingen van interface-teksten in een bestand per taal.
- Content collections: `kennisbank`, `paginas` en later `blog`, elk per taal, met een schema (titel, beschrijving, datum, taal, optionele slug van de vertaling).
- Geen databank, geen server, geen formulierverwerking op de site.

Voorgestelde mappen

```
src/
  content/        markdown per taal
  components/     PriceTable, PromoBlock, CountdownBanner, ...
  data/feed.json  laatst opgehaalde feed (in git, als vangnet)
  i18n/           interface-teksten nl en en
  layouts/
  pages/
scripts/
  fetch-feed.mjs  haalt de feed op en schrijft feed.json
.github/workflows/
  deploy.yml      build en uitrol
docs/
```

## Build en uitrol

1. Een GitHub Actions-workflow draait bij elke push naar `main`, bij `repository_dispatch` (event `feed-changed`) en elke nacht.
2. Stappen: feed ophalen, `astro build`, Pagefind-index maken, upload.
3. Upload naar Combell via SFTP of rsync over SSH, met een aparte SSH-sleutel enkel voor deze map. Geheimen staan in GitHub Secrets, nooit in de repo.
4. Rook-test na de uitrol: de home en de prijzenpagina geven 200 en bevatten minstens een prijs.
5. Een pull request krijgt een voorbeeld-build (bv. Cloudflare Pages of een tijdelijke map op Combell), zodat de eigenaar wijzigingen kan bekijken voor ze live gaan. Kies bij de start de eenvoudigste werkende optie.

Terugdraaien: een vorige commit opnieuw uitrollen. De workflow kan ook handmatig gestart worden.

## Beveiliging en prestaties

- Alleen statische bestanden op de server. Geen PHP, geen admin-omgeving.
- Veiligheidskoppen via `.htaccess` (Combell): HSTS, `X-Content-Type-Options`, `Referrer-Policy`, een strikte `Content-Security-Policy` die enkel de eigen domeinen en het feed-domein toelaat.
- Afbeeldingen via `astro:assets` (automatisch verkleind, moderne formaten).
- Doel: Lighthouse boven 95 op alle vier de onderdelen, geen lettertypes van derden zonder reden (zelf hosten).
- Toegankelijkheid: correcte koppen, contrast, toetsenbordbediening, `lang`-attribuut per pagina.

## Onderhoud

- `docs/beheer.md` (te schrijven bij de eerste oplevering): hoe een pagina toevoegen of wijzigen, hoe een vertaling toevoegen, hoe een build handmatig starten, wat te doen als de feed uitvalt, hoe dependencies bijgewerkt worden (Dependabot met wekelijkse pull requests).
- Een nieuwe Astro-hoofdversie wordt pas na test op een voorbeeld-omgeving doorgevoerd.
