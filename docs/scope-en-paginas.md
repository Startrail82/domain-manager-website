# Scope en paginastructuur

## Doel van de site

Bezoekers overtuigen en doorsturen naar de app: scherpe prijzen tonen, vertrouwen opbouwen, vragen beantwoorden. De site is geen webshop.

## Fase 1 - pagina's

| Pagina | Inhoud |
| --- | --- |
| Home | Zoekbalk (stuurt naar de app), voordelen, uitgelichte prijzen uit de feed, korte uitleg hoe het werkt, vertrouwenspunten |
| Prijzen | Tabel met alle actieve extensies uit de feed: registratie, verlenging, transfer, prijs incl. BTW. Verlengprijs altijd zichtbaar |
| Hoe werkt het | Stappen: zoeken, bestellen, betalen, beheren. Uitleg over DNS, verlengingen en overdracht |
| Kennisbank | Artikelen in markdown met Pagefind-zoekfunctie. Startset: wat is DNS, wat is een auth-code, domein verhuizen, DNS-records uitgelegd, wat is DNSSEC, wat gebeurt er als een domein vervalt |
| Over ons | Wie zit erachter (verkopende partij: Blue Light One CommV), contactgegevens |
| Contact | Verwijst naar het contactformulier in de app en toont de bedrijfsgegevens |
| Juridisch (links) | Algemene voorwaarden, privacyverklaring, cookiebeleid: linken naar de app, de enige bron |
| Status | Toont `/status` uit de feed (is de dienst in orde). Optioneel |
| 404 | Eigen pagina met zoekbalk |

Header: logo, Prijzen, Hoe werkt het, Kennisbank, taalwissel, knop "Inloggen" (naar de app) en knop "Domein zoeken".
Footer: links naar juridische teksten, contact, taalwissel, bedrijfsgegevens met BTW-nummer.

## Fase 2

- Promoblok op de home en een pagina "Acties" gevoed door `/promoties`.
- Aftelbanner bovenaan de site tijdens een lopende actie.
- Blog of nieuwsberichten (markdown).
- Pagina's per use case (domein voor je bedrijf, voor je vereniging, voor je portfolio).

## Fase 3

- Een landingspagina per extensie, automatisch gegenereerd uit de feed (bv. `/nl/extensies/be`), met prijs, uitleg en regels.
- Chatbot op de kennisbank (samen met de app-chatbot).
- Vergelijkingspagina's voor SEO.

## Inhoudsregels

- Prijzen op de site komen altijd uit de feed. Typ nooit een prijs in een tekst. Gebruik een component die de feed leest.
- Staat er op een pagina een prijs, dan staat de verlengprijs er zichtbaar bij.
- Noem nooit "gratis" of "tot X% korting" zonder dat het uit een promo in de feed komt.
- Teksten over regels per extensie (bv. .be of .eu) komen enkel op de site nadat ze zijn nagekeken tegen de registerregels (zie open punten in de app).
