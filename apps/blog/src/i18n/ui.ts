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
    'post.minRead': 'min read',
    'post.previous': 'Newer article',
    'post.next': 'Older article',


    // Navbar
    'nav.rss': 'RSS',

    // Tag filter
    'tagFilter.placeholder': 'Search articles...',

    // Table of contents
    'toc.title': 'On this page',


    // Author
    'author.label': 'Written by',

    // Share buttons
    'share.linkedin': 'Share on LinkedIn',
    'share.twitter': 'Share on Twitter',
    'share.facebook': 'Share on Facebook',
    'share.copyLink': 'Copy link',
    'share.title': 'Share',

    // 404 page
    'notFound.title': 'Page not found',
    'notFound.body': "This article doesn't exist or has moved.",
    'notFound.back': 'Back to the blog',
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
    'post.minRead': 'min de lecture',
    'post.previous': 'Article plus récent',
    'post.next': 'Article plus ancien',


    // Navbar
    'nav.rss': 'RSS',

    // Tag filter
    'tagFilter.placeholder': 'Rechercher un article...',

    // Table of contents
    'toc.title': 'Sur cette page',


    // Author
    'author.label': 'Écrit par',

    // Share buttons
    'share.linkedin': 'Partager sur LinkedIn',
    'share.twitter': 'Partager sur Twitter',
    'share.facebook': 'Partager sur Facebook',
    'share.copyLink': 'Copier le lien',
    'share.title': 'Partager',

    // 404 page
    'notFound.title': 'Page introuvable',
    'notFound.body': "Cet article n'existe pas ou a été déplacé.",
    'notFound.back': 'Retour au blog',
  },
} as const

export type UiKey = keyof (typeof ui)['en']
