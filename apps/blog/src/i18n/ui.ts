export const defaultLang = 'fr' as const

export const ui = {
  en: {
    // Index page
    'index.title': 'Articles',
    'index.heading.prefix': 'Latest',
    'index.heading.highlight': 'articles',
    'index.lead': 'Design notes, migrations and tooling behind Mineral, the Dart framework for Discord bots.',
    'index.empty': 'No articles yet.',
    'index.noResults': 'No articles match your search.',

    // RSS
    'rss.title': 'Mineral blog',
    'rss.description': 'Latest articles about Mineral, the Dart framework for Discord bots.',


    // Post layout
    'post.back': 'Back to writing',
    'post.published': 'Published',
    'post.minRead': 'min read',


    // Navbar
    'nav.rss': 'RSS',

    // Tag filter
    'tagFilter.placeholder': 'Search articles...',

    // Table of contents
    'toc.title': 'On this page',

    // Sponsors
    'sponsors.title': 'Sponsors',

    // Author
    'author.label': 'Written by',

    // Share buttons
    'share.linkedin': 'Share on LinkedIn',
    'share.twitter': 'Share on Twitter',
    'share.facebook': 'Share on Facebook',
    'share.copyLink': 'Copy link',
  },
  fr: {
    // Index page
    'index.title': 'Articles',
    'index.heading.prefix': 'Derniers',
    'index.heading.highlight': 'articles',
    'index.lead': 'Choix de conception, migrations et outils derrière Mineral, le framework Dart pour créer des bots Discord.',
    'index.empty': 'Aucun article pour le moment.',
    'index.noResults': 'Aucun article ne correspond à votre recherche.',

    // RSS
    'rss.title': 'Blog Mineral',
    'rss.description': 'Les derniers articles sur Mineral, le framework Dart pour créer des bots Discord.',


    // Post layout
    'post.back': "Retour aux articles",
    'post.published': 'Publié le',
    'post.minRead': 'min de lecture',


    // Navbar
    'nav.rss': 'RSS',

    // Tag filter
    'tagFilter.placeholder': 'Rechercher un article...',

    // Table of contents
    'toc.title': 'Sur cette page',

    // Sponsors
    'sponsors.title': 'Sponsors',

    // Author
    'author.label': 'Écrit par',

    // Share buttons
    'share.linkedin': 'Partager sur LinkedIn',
    'share.twitter': 'Partager sur Twitter',
    'share.facebook': 'Partager sur Facebook',
    'share.copyLink': 'Copier le lien',
  },
} as const

export type UiKey = keyof (typeof ui)['en']
