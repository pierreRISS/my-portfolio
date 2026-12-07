// ─────────────────────────────────────────────────────────────────────────────
//  Contenu du portfolio — modifie librement ce fichier pour mettre à jour le site.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Pierre Riss',
  title: 'Mise en production d’apps',
  school: 'Étudiant en 3ᵉ année à Epitech',
  pitch:
    'Du code qui tourne chez de vrais utilisateurs. Six apps sur les stores chez ET Edutainment, et Guava, en prod avec plus de 200 inscrits.',
  aside:
    'À côté, je fais de l’impro et j’anime des ateliers dans une asso d’éloquence.',
  photo: '', // ← ex: '/photo.jpg' (fichier à déposer dans /public)
  location: 'Lyon · Chambéry · remote',
  email: 'pierre.riss.pro@gmail.com',
  phone: '07 69 19 20 57',
  phoneHref: '+33769192057',
  github: 'https://github.com/pierreRISS',
  linkedin: 'https://www.linkedin.com/in/pierre-riss-b90bb227a',
}

export const availability = {
  label: 'Recherche un stage de 5 mois',
  period: 'Du 29 mars au 23 août 2027',
  detail: 'Mise en production, à Lyon, Chambéry ou en remote',
}

export const highlights = [
  { value: '6', label: 'apps sur l’App Store et Google Play' },
  { value: '5 000+', label: 'installations cumulées' },
  { value: '200+', label: 'inscrits sur Guava' },
]

// Chaque expérience : quelques paragraphes courts (body), puis les visuels.
//   apps → apps publiées, cliquables ; diagrams → schéma de flux ; visual / gallery → images
export const experiences = [
  {
    role: 'Stage à temps partiel, 2 jours par semaine, mise en production mobile',
    company: 'ET Edutainment',
    link: 'https://www.et-edutainment.com/en',
    period: 'Sept. 2026 – Fév. 2027',
    body: [
      'Six mois. Seul dev. Six apps sur l’App Store et Google Play, plus de 5 000 installations.',
      'Au départ, des apps web Lovable déployées à la main. Je les ai passées en apps natives avec Capacitor et Firebase, puis j’ai monté un pipeline Codemagic et Fastlane. Un push sur prod envoie iOS sur TestFlight et Android sur le test interne de Google Play.',
      'Ce qui a cassé. Une version « 19 » au lieu de « 1.0.13 » relançait la pop-up de mise à jour à chaque ouverture. Les numéros de version sont maintenant calculés via les API d’App Store Connect et de Google Play.',
      'Une personne non technique publie maintenant seule, depuis un outil que j’ai codé. Une nouvelle app sort en 4 à 5 h, contre 3 jours pour la première. Artlea a eu un article dans Le Progrès.',
    ],
    more: [
      'La signature est automatique et les clés restent dans les secrets. Si un build échoue, le pipeline sort les erreurs Xcode utiles des logs.',
      'Un message distant permet d’afficher une annonce dans les apps sans publier de nouvelle version.',
      'En production, je suis les crashs et l’usage avec Firebase Crashlytics et Analytics, et l’attribution avec Adjust.',
      'J’ai refait l’UX de Mon Ami Max, qui devient payante, avec un parcours par classe, une bibliothèque de cours et d’exercices et un onboarding de niveau.',
      'Quand j’améliore une app, je reporte les changements sur les autres. Par exemple 30 commits de GeoLea vers ArtLea et Histolea, testés avec un plan de 126 points sur un vrai téléphone.',
      'J’ai écrit mes propres skills Claude Code pour l’audit avant soumission Apple, la configuration Xcode et Crashlytics.',
    ],
    // Clic sur une app → ses captures. Sans `shots`, l'app n'est pas cliquable.
    apps: [
      { name: 'ArtLea', icon: '/projects/et/artlea.jpg', link: 'https://apps.apple.com/fr/app/artlea/id6788342945', shots: [1, 2, 3].map((n) => `/projects/et/artlea-${n}.jpg`) },
      { name: 'Histolea', icon: '/projects/et/histolea.jpg', link: 'https://apps.apple.com/fr/app/histolea/id6754385208', shots: [1, 2, 3].map((n) => `/projects/et/histolea-${n}.jpg`) },
      { name: 'GeoLea', icon: '/projects/et/geolea.jpg', link: 'https://apps.apple.com/fr/app/geolea/id6761361691', shots: [1, 2, 3].map((n) => `/projects/et/geolea-${n}.jpg`) },
      { name: 'HistoChrono', icon: '/projects/et/histochrono.jpg', link: 'https://apps.apple.com/fr/app/histochrono/id6781705153', shots: [1, 2, 3].map((n) => `/projects/et/histochrono-${n}.jpg`) },
      { name: 'GeoTarget', icon: '/projects/et/geotarget.jpg', link: 'https://apps.apple.com/fr/app/geotarget-jeu-de-g%C3%A9o/id6813519978', shots: [1, 2, 3].map((n) => `/projects/et/geotarget-${n}.jpg`) },
      { name: 'Mon Ami Max', icon: '/projects/et/monamimax.jpg', link: 'https://apps.apple.com/fr/app/mon-ami-max/id6826150132', shots: [1, 2, 3].map((n) => `/projects/et/monamimax-${n}.jpg`) },
    ],
    diagrams: [
      {
        title: 'Du push au store',
        steps: [
          [
            { label: 'push sur main', sub: 'build de test', tone: 'ink' },
            { label: 'push sur prod', sub: 'ou prod-ios / prod-android', tone: 'ink' },
          ],
          [
            { label: 'Build iOS', sub: 'Codemagic · Mac M2' },
            { label: 'Build Android', sub: 'Codemagic · Fastlane' },
          ],
          [
            { label: 'Version calculée', sub: 'API App Store Connect' },
            { label: 'versionCode + 1', sub: 'API Google Play' },
          ],
          [
            { label: 'TestFlight', sub: 'testeurs internes' },
            { label: 'Play · test interne', sub: 'build signé' },
          ],
          [{ label: 'Personne non technique', sub: 'depuis un outil que j’ai codé', tone: 'accent' }],
          [{ label: 'App Store et Google Play', tone: 'ink' }],
        ],
        caption:
          'Le pipeline s’occupe de la signature et des numéros de version. Il ne reste qu’un clic à faire à la main, la soumission.',
      },
    ],
    tags: ['Capacitor', 'Codemagic', 'Fastlane', 'App Store Connect API', 'Firebase', 'RevenueCat'],
  },
  {
    role: 'Co-fondateur et développeur',
    company: 'Guava',
    period: 'Juin – Nov. 2026',
    visual: '/projects/guava-collage.jpg',
    gallery: [
      { src: '/projects/guava-trio.jpg', caption: 'La fiche, l’entraînement et la série du jour.' },
      { src: '/projects/guava-qcm.jpg', caption: 'Un QCM corrigé proposition par proposition.' },
    ],
    body: [
      'Révision par QCM pour les étudiants en PASS et LAS. Co-fondé avec un étudiant en médecine, je fais le produit et la technique.',
      'En prod. Plus de 200 inscrits.',
      'Ce qui a cassé. Un gros cours a épuisé le quota de 400k tokens par minute et 13 chapitres ont échoué. J’ai ajouté un limiteur qui compte les tokens avant chaque appel, partagé entre les instances via Postgres. Un dépôt qui plante reprend maintenant document par document.',
      'Le cache de prompt ne s’active qu’au-dessus d’un seuil propre à chaque modèle, 1 024 tokens sur Sonnet et 4 096 sur Haiku. Les seuils sont codés modèle par modèle.',
    ],
    tags: ['Python', 'FastAPI', 'Mistral', 'Claude', 'Docker', 'Scaleway'],
  },
  {
    role: 'Stage R&D, planification automatique de chantiers',
    company: 'Anav – Pilote Soft',
    link: 'https://enbref.anav.app/',
    period: 'Juil. – Déc. 2025',
    body: [
      'Planification automatique des chantiers dans un logiciel pour PME du BTP. Six mois en R&D.',
      'Cinq stratégies comparées sur des benchmarks. Intégration full stack dans le produit, de la base de données au front, en FastAPI et Vue.js. En test chez des clients à la fin du stage.',
    ],
    visual: '/projects/anav-benchmark.jpg',
    visualCaption:
      'Les 5 stratégies sur 3 types de chantier. En haut le planning, en bas la charge des équipes. Le calcul va de l’instantané à un temps court ou moyen.',
    tags: ['Python', 'FastAPI', 'Vue.js', 'Base de données', 'Benchmarking'],
  },
]

// Projets « architecture & systèmes » : cartes uniformes, une seule visuel par carte
//   visual → { type: 'diagram', steps } ou { type: 'image', src, caption? }
//   wide   → la carte prend toute la largeur
export const archProjects = [
  {
    name: 'AREA',
    meta: 'TypeScript, NestJS, PostgreSQL',
    role: 'Responsable de l’architecture',
    blurb: 'Plateforme d’automatisation type Zapier. Une action sur un service déclenche une réaction sur un autre.',
    points: [
      'Workflows stockés en arbres de nœuds, déclenchés par des hooks.',
      'File d’attente persistante : un job par workflow, avancement sauvegardé nœud par nœud.',
      'Découpage du MVP et répartition des chantiers dans l’équipe.',
    ],
    visual: { type: 'image', src: '/projects/area.jpg' },
    fact: 'Responsable de l’architecture, équipe de 4. Document d’architecture et contrat d’API écrits. En cours.',
  },
  {
    name: 'Zappy',
    meta: 'C++, sockets TCP, threads, mutex',
    role: 'Le serveur multi-clients',
    blurb: 'Simulation réseau en temps réel.',
    points: ['Sockets TCP, threads et mutex.'],
    visual: { type: 'image', src: '/projects/zappy.png' },
    fact: 'Ma partie, le serveur multi-clients. Il synchronise une carte partagée entre tous les clients.',
  },
  {
    name: 'Arcade',
    meta: 'C++, équipe de 3',
    role: 'L’architecture',
    blurb: 'Chaque jeu et chaque bibliothèque graphique est une .so chargée à l’exécution.',
    points: ['Capture : le menu liste les .so trouvées, puis Nibbler tourne sur la bibliothèque X11.'],
    visual: { type: 'image', src: '/projects/arcade.jpg', dark: true },
    fact: 'Ma partie, l’architecture. Sur la capture, Nibbler tourne sur la bibliothèque X11.',
  },
]

// Autres projets : liste compacte, repliée après les 4 premiers
//   image → miniature (facultative)
export const otherProjects = [
  {
    name: 'Hackathon Hacktoberfest',
    featured: true,
    won: true,
    meta: 'Gagné · oct. 2026',
    blurb: 'Une ville en 3D où un événement se déclenche et les habitants réagissent. Équipe de 3, code écrit avec des agents IA.',
    image: '/projects/hacktoberfest.jpg',
  },
  {
    name: 'Hackathon Sopra Steria',
    featured: true,
    meta: 'Participant · 2 jours · oct. 2026',
    blurb: 'Un produit pour aider les familles d’aidants à se répartir la charge. Équipe de 4, conçu et pitché en 2 jours.',
    image: '/projects/hackathon-sopra.jpg',
  },
  {
    name: 'R-Type',
    meta: 'C++',
    blurb: 'Jeu multijoueur client-serveur.',
    image: '/projects/rtype.jpg',
    fact: 'Ma partie, l’audio et l’accessibilité. Mode daltonien, hitboxes visibles, touches remappables. En cours.',
  },
  {
    name: 'Captivea',
    meta: 'Gladia, Kyutai, 2 caméras',
    image: '/projects/captivea.jpg',
    blurb: 'Régie et streaming d’un événement, sous-titré en direct.',
    fact: 'Sous-titres français vers anglais en temps réel. Gladia et Kyutai comparés avant de choisir. Mission du 16 sept. 2026.',
  },
  {
    name: 'Zelia',
    meta: 'Python, YOLO, Blender',
    blurb: 'Compter les pièces de puzzle pour Emmaüs.',
    image: '/projects/zelia.jpg',
    repo: 'https://github.com/pierreRISS/Zelia-',
    fact: 'Dataset d’entraînement généré sous Blender.',
  },
  {
    name: 'Dashboard',
    meta: 'Full-stack, Docker, OAuth Discord',
    blurb: 'Tableau de bord à widgets. Météo, horloges, avions en temps réel.',
    image: '/projects/dashboard.jpg',
    fact: 'Connexion OAuth avec Discord. Travail sur l’accessibilité.',
  },
  {
    name: 'Lunar Lander',
    meta: 'Python, PyTorch',
    blurb: 'Un agent d’apprentissage par renforcement qui fait atterrir un vaisseau.',
    image: '/projects/lunarlander.png',
  },
  {
    name: 'Raytracer',
    meta: 'C++',
    blurb: 'Moteur de rendu 3D qui lit une scène décrite dans un fichier.',
    image: '/projects/raytracer.png',
    fact: 'Primitives, éclairages, réflexions.',
  },
]

export const skills = [
  {
    label: 'CI/CD & stores',
    items: ['Codemagic', 'Fastlane', 'TestFlight', 'App Store Connect', 'Play Console', 'Signature & provisioning', 'Capacitor', 'RevenueCat'],
  },
  {
    label: 'Suivi en production',
    items: ['Firebase Crashlytics & Analytics', 'Adjust', 'Contrôle de santé après déploiement'],
  },
  {
    label: 'LLM en production',
    items: ['API Claude et Mistral', 'Cache de prompt', 'Limitation de débit', 'Suivi des coûts'],
  },
  {
    label: 'Cloud & infra',
    items: ['Docker', 'Scaleway (autoscaling, Edge Services, Object Storage)', 'Linux', 'Bash'],
  },
  {
    label: 'Langages',
    items: ['Python · FastAPI', 'C', 'C++', 'Notions : Vue 3, Go, TypeScript'],
  },
]

export const education = [
  {
    school: 'Epitech',
    detail: 'Programme Grande École, ingénierie logicielle (Bac+5)',
    period: '3ᵉ année · en cours',
  },
  {
    school: 'Baccalauréat',
    detail: 'Spécialités Informatique (NSI) et Mathématiques',
  },
]

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B2 · 780 au TEPitech, 2 ans de scolarité aux États-Unis' },
]

export const involvement = [
  {
    name: 'Imp(r)ose-Toi !',
    detail: 'J’anime 2 ateliers d’éloquence et d’impro de 2 h par semaine.',
  },
  {
    name: 'Ambassadeur Epitech',
    detail: 'En 1ʳᵉ année, je faisais les salons, les portes ouvertes et des présentations en lycée.',
  },
]

export const interests = ['Théâtre d’impro', 'Stand-up', 'Guitare', 'Aviation', 'Impression 3D']
