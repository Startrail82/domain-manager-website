export const languages = ['nl', 'en'] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  nl: {
    skip: 'Naar de inhoud',
    nav: { home: 'Home', about: 'Over ons', contact: 'Contact' },
    home: {
      title: 'Domeinnamen zonder gedoe',
      description: 'Domeinnamen zoeken, registreren en beheren, helder en eerlijk geprijsd. Binnenkort beschikbaar.',
      badge: 'Binnenkort beschikbaar',
      h1: 'Je domeinnaam, zonder gedoe',
      lead: 'Domeinnamen zoeken, registreren en beheren met heldere prijzen, ook voor de verlenging. We zijn bezig met de laatste voorbereidingen.',
      searchLabel: 'Zoek je domeinnaam',
      searchPlaceholder: 'bijvoorbeeld jouwnaam.be',
      searchButton: 'Zoeken',
      searchSoon: 'Zoeken en registreren van domeinnamen is nog niet open. Kom binnenkort terug.',
      cards: [
        { t: 'Heldere prijzen', p: 'Je ziet vooraf wat registratie en verlenging kosten, inclusief btw. Geen verrassingen achteraf.' },
        { t: 'Zoeken en registreren', p: 'Controleer of je gewenste naam vrij is en registreer hem in een paar stappen.', soon: true },
        { t: 'Eenvoudig beheer', p: 'Beheer je DNS-instellingen en verlengingen op een plaats, met hulp in gewone taal.', soon: true },
      ],
      soon: 'Binnenkort',
    },
    about: {
      title: 'Over ons',
      description: 'Wie zit er achter deze dienst voor domeinnamen.',
      h1: 'Over ons',
      p1: 'Deze dienst voor domeinnamen wordt aangeboden door een kleine Belgische onderneming. We willen domeinnamen begrijpelijk maken voor particulieren en kleine bedrijven: duidelijke prijzen, duidelijke uitleg, een mens als je er niet uitgeraakt.',
      p2: 'De dienst is nog niet open. Zoeken en registreren van domeinnamen volgt binnenkort.',
      seller: 'Verkopende partij',
    },
    contact: {
      title: 'Contact',
      description: 'Contactgegevens van de verkopende partij.',
      h1: 'Contact',
      intro: 'Dit zijn de gegevens van de onderneming achter de dienst.',
      name: 'Naam',
      address: 'Adres',
      enterprise: 'Ondernemingsnummer',
    },
    notFound: { title: 'Pagina niet gevonden', h1: 'Pagina niet gevonden', p: 'Deze pagina bestaat niet (meer).', back: 'Terug naar de startpagina' },
    footer: { rights: 'Alle rechten voorbehouden.', enterprise: 'Ondernemingsnr.' },
  },
  en: {
    skip: 'Skip to content',
    nav: { home: 'Home', about: 'About us', contact: 'Contact' },
    home: {
      title: 'Domain names without the hassle',
      description: 'Search, register and manage domain names with clear, honest pricing. Coming soon.',
      badge: 'Coming soon',
      h1: 'Your domain name, without the hassle',
      lead: 'Search, register and manage domain names with clear prices, renewals included. We are finishing the last preparations.',
      searchLabel: 'Search your domain name',
      searchPlaceholder: 'for example yourname.be',
      searchButton: 'Search',
      searchSoon: 'Searching and registering domain names is not open yet. Please come back soon.',
      cards: [
        { t: 'Clear prices', p: 'You see up front what registration and renewal cost, VAT included. No surprises afterwards.' },
        { t: 'Search and register', p: 'Check whether your preferred name is free and register it in a few steps.', soon: true },
        { t: 'Simple management', p: 'Manage your DNS settings and renewals in one place, with help in plain language.', soon: true },
      ],
      soon: 'Coming soon',
    },
    about: {
      title: 'About us',
      description: 'Who is behind this domain name service.',
      h1: 'About us',
      p1: 'This domain name service is offered by a small Belgian company. We want to make domain names understandable for individuals and small businesses: clear prices, clear explanations, and a human when you get stuck.',
      p2: 'The service is not open yet. Searching and registering domain names will follow soon.',
      seller: 'Seller',
    },
    contact: {
      title: 'Contact',
      description: 'Contact details of the selling party.',
      h1: 'Contact',
      intro: 'These are the details of the company behind the service.',
      name: 'Name',
      address: 'Address',
      enterprise: 'Company number',
    },
    notFound: { title: 'Page not found', h1: 'Page not found', p: 'This page does not exist (anymore).', back: 'Back to the home page' },
    footer: { rights: 'All rights reserved.', enterprise: 'Company no.' },
  },
} as const;

export function t(lang: Lang) { return ui[lang]; }
export function path(lang: Lang, slug = '') { return `/${lang}/${slug ? slug + '/' : ''}`; }
