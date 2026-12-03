# Huisstijl, juridisch en SEO

## Huisstijl

- Merknaam, logo, kleuren en lettertypes komen uit de merkbrainstorm (nog te doen, zie open punten). Tot dan: neutrale werknaam en tijdelijke kleuren in een centraal bestand met CSS-variabelen (`src/styles/tokens.css`), zodat het merk later op een plaats wijzigt.
- De app gebruikt dezelfde tokens (kleuren, lettertypes, hoekradius, knopstijl), zodat site en app als een geheel voelen. Als de tokens wijzigen, wijzigen ze in beide projecten. Bewaar een kopie van de tokens in beide repos en vermeld in de commit dat de andere repo ook moet volgen.
- Ontwerp: rustig, snel, veel witruimte, een duidelijke primaire knop ("Domein zoeken"). Mobiel eerst.
- De prijs is het sterkste argument: de zoekbalk en de prijs staan bovenaan, zonder omwegen.

## Juridische teksten

- Algemene voorwaarden, bijzondere voorwaarden domeinregistratie, privacyverklaring en cookiebeleid staan in de app (met versiebewaking). De site linkt ernaar met een vaste link per taal, bv. `https://mijn.merk.be/voorwaarden?lang=nl`. De site toont ze niet zelf.
- Verplichte vermeldingen in de footer: naam van de verkopende partij (Blue Light One CommV), adres, ondernemingsnummer, BTW-nummer, contactgegevens.
- Cookies: de site gebruikt geen cookies tenzij noodzakelijk. Is er geen niet-noodzakelijke cookie, dan is er ook geen cookiebanner nodig. Voeg die enkel toe als later iets wordt toegevoegd dat toestemming vraagt.
- Prijzen worden duidelijk getoond met BTW en met de verlengprijs, om misleiding te vermijden.

## SEO

- Eigen titel en beschrijving per pagina en per taal, `hreflang` tussen nl en en, `canonical`, sitemap en `robots.txt`.
- Gestructureerde gegevens (JSON-LD): `Organization`, `FAQPage` voor kennisbankartikelen met vragen, `Product` met `Offer` voor de prijspagina's per extensie in fase 3.
- Mooie URL's, bv. `/nl/prijzen`, `/nl/kennisbank/wat-is-dns`.
- Open Graph-afbeeldingen per pagina, automatisch gegenereerd met het logo.
- De kennisbank is het belangrijkste SEO-middel: vragen die mensen echt stellen (hoe verhuis ik een domein, wat kost een .be, hoe stel ik MX-records in).
