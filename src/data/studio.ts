export type ProjectCategory =
  | 'Tous'
  | 'Industriel'
  | 'Architecture professionnelle'
  | 'Architecture sportive'
  | 'Propriété résidentielle';

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspect: '16/9' | '4/3' | '3/4' | '9/16';
}

export interface ArchitecturalProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  location: string;
  yearLabel: string;
  surfaceLabel: string;
  coverImage: string;
  coverAlt: string;
  layoutHint: 'panoramic' | 'portrait' | 'landscape';
  shortDescription: string;
  concept: string;
  exteriorDetails: string;
  interiorDetails: string;
  materials: string[];
  spatialPrinciple: string;
  climateResponse: string;
  gallery: ProjectGalleryItem[];
  planVariant: 'courtyard' | 'coastal' | 'pavilion' | 'threshold';
}

export interface StudioService {
  number: string;
  title: string;
  durationHint: string;
  summary: string;
  deliverables: string;
  clientSteps: string[];
}

export interface CoverageZone {
  id: string;
  region: string;
  tag: string;
  scope: string;
  mapX: number;
  mapY: number;
}

export interface MaterialStudy {
  id: string;
  name: string;
  origin: string;
  finish: string;
  role: string;
  description: string;
  swatchBase: string;
  swatchGrain: string;
}

export const STUDIO_INFO = {
  brandName: 'YASSINE MSEDDI ARCHITECTE',
  wordmark: 'Yassine Mseddi',
  foundedYear: '2013',
  coordinates: "34°44'N · 10°45'E",
  statement: 'Nous bâtissons des rêves depuis 2016.',
  philosophy: "L'Harmonie entre Héritage et Modernité.",
  city: 'Sfax, Tunisie',
  addressPlaceholder: 'Sfax, Tunisie — [Adresse exacte du studio à compléter]',
  phoneDisplay: '+216 55 77 44 91',
  phoneHref: 'tel:+21655774491',
  whatsappDisplay: 'WhatsApp Direct [Numéro à configurer]',
  whatsappHref:
    'https://wa.me/21600000000?text=Bonjour%20Yassine%20Mseddi%20Architecte%2C%20je%20souhaite%20%C3%A9changer%20au%20sujet%20d%E2%80%99un%20projet%20architectural.',
  emailDisplay: 'contact@yassinemseddi-architecte.tn [Adresse à confirmer]',
  emailHref: 'mailto:contact@yassinemseddi-architecte.tn',
  hoursDisplay: 'Lundi – Vendredi · 08h30 – 17h30 [Horaires à confirmer]',
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@yassine.mseddi_architecte',
      href: 'https://www.instagram.com/yassine.mseddi_architecte/',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Yassine Mseddi Architecte',
      href: 'https://www.linkedin.com/company/mseddiyassinearchitecte',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Yassine Mseddi Architecte',
      href: 'https://www.facebook.com/Yassine.Mseddi.Architecte/',
    },
  ],
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_mediterranean_villa_1795872421996.jpg',
  alt: 'Villa méditerranéenne contemporaine en pierre calcaire et enduit à la chaux au coucher du soleil, bassin miroir et olivier centenaire',
};

export const ABOUT_MEDIA = {
  src: '/src/assets/images/about_studio_atelier_1795872422516.jpg',
  alt: 'Cour intérieure et galerie d’architecture baignée de lumière rasante entre colonnade en pierre et menuiseries en chêne',
};

export const MATERIALS_ATLAS: MaterialStudy[] = [
  {
    id: 'calcaire',
    name: 'Pierre Calcaire Locale',
    origin: 'Carrières tunisiennes',
    finish: 'Bouchardée, sciée ou adoucie',
    role: 'Masse thermique & ancrage territorial',
    description:
      'Extraite des bancs calcaires régionaux, la pierre absorbe la chaleur diurne et ancre les volumes dans la lumière dorée de Sfax.',
    swatchBase: '#DDD4C6',
    swatchGrain: 'radial-gradient(rgba(37,37,37,0.12) 1px, transparent 0)',
  },
  {
    id: 'chaux',
    name: 'Enduit à la Chaux Ferrée',
    origin: 'Tradition artisanale méditerranéenne',
    finish: 'Lissée à la taloche, mat velouté',
    role: 'Respiration hygrothermique & douceur lumineuse',
    description:
      'Appliquée en passes successives, la chaux naturelle diffuse la lumière zénithale sans éblouissement tout en régulant l’atmosphère intérieure.',
    swatchBase: '#F2EEE7',
    swatchGrain: 'linear-gradient(125deg, rgba(133,129,123,0.08) 25%, transparent 60%)',
  },
  {
    id: 'cedre',
    name: 'Bois de Cèdre & Chêne Huilé',
    origin: 'Menuiserie architecturale sur mesure',
    finish: 'Brossé fin, huile mate naturelle',
    role: 'Brise-soleil, moucharabiehs & seuils tactiles',
    description:
      'Employé pour les lames orientables et les portes pivotantes toute hauteur, le bois filtre le soleil d’été et réchauffe la géométrie minérale.',
    swatchBase: '#A67C52',
    swatchGrain: 'repeating-linear-gradient(90deg, rgba(37,37,37,0.08) 0px, rgba(37,37,37,0.08) 1px, transparent 1px, transparent 6px)',
  },
  {
    id: 'beton',
    name: 'Béton Architectural Brut',
    origin: 'Coffrage bois ou lisse sur site',
    finish: 'Teinte sable minéral',
    role: 'Porte-à-faux structurels & casquettes solaires',
    description:
      'Permet de dessiner de larges auvents horizontaux qui protègent les façades vitrées et projettent des ombres géométriques nettes.',
    swatchBase: '#C8C3BA',
    swatchGrain: 'radial-gradient(rgba(37,37,37,0.09) 1.2px, transparent 0)',
  },
];

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'complexe-industriel-tunis',
    number: '01',
    title: 'Complexe Industriel',
    subtitle: 'Pôle industriel de pièces de rechange automobiles',
    category: 'Industriel',
    location: 'Tunis, Tunisia',
    yearLabel: 'Pôle industriel & tertiaire',
    surfaceLabel: 'Tunis · Automobile & Logistique',
    coverImage: '/assets/aistudio/complexe-industriel-01.png',
    coverAlt:
      'Complexe Industriel à Tunis : volumétrie orthogonale blanche avec panneaux noirs, accents jaune vif et brise-soleil horizontaux métalliques',
    layoutHint: 'panoramic',
    shortDescription:
      'Une volumétrie orthogonale imposante à Tunis associant revêtement blanc épuré, panneaux noirs, accents jaune vif et brise-soleil métalliques pour transcender l’architecture industrielle.',
    concept:
      "Pour ce pôle industriel de pièces de rechange à Tunis, nous avons conçu une volumétrie orthogonale imposante qui reflète la rigueur et la modernité du secteur automobile. L'enveloppe architecturale se pare d'un revêtement blanc épuré, dynamisé par de vastes panneaux noirs et des accents jaune vif qui affirment l'identité visuelle de l'établissement. Les façades sont habilement rythmées par de larges baies vitrées et des brise-soleil horizontaux métalliques, alliant confort thermique et esthétique résolument high-tech. L'esplanade d'accueil, agrémentée d'aménagements paysagers soignés et pavoisée de drapeaux internationaux, souligne l'envergure globale et le prestige des partenariats de l'entreprise. Notre philosophie fut de transcender l'image de l'entrepôt traditionnel pour ériger un véritable écrin contemporain, symbole d'innovation et d'excellence technique.",
    exteriorDetails:
      'Enveloppe orthogonale blanche à calepinage régulier, vastes panneaux noirs, accents jaune vif identitaires, brise-soleil horizontaux métalliques et esplanade paysagère pavoisée de drapeaux internationaux.',
    interiorDetails:
      'Larges baies vitrées apportant une lumière naturelle maîtrisée aux espaces d’accueil, bureaux techniques et zones d’exposition reliés par une passerelle vitrée.',
    materials: [
      'Revêtement blanc épuré',
      'Panneaux architecturaux noirs',
      'Brise-soleil métalliques',
      'Accents jaune vif & vitrage',
    ],
    spatialPrinciple:
      'Deux volumes orthogonaux articulés par une passerelle vitrée au-dessus d’une esplanade d’accueil paysagère.',
    climateResponse:
      'Brise-soleil horizontaux métalliques filtrant l’ensoleillement direct sur les larges baies vitrées.',
    gallery: [
      {
        src: '/assets/aistudio/complexe-industriel-01.png',
        alt: 'Vue d’ensemble du Complexe Industriel au crépuscule avec façade blanche, panneaux noirs et éclairage chaleureux des baies vitrées',
        caption: 'Perspective principale au crépuscule : dialogue entre volumes blancs, panneaux noirs et baies vitrées illuminées.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/complexe-industriel-02.png',
        alt: 'Perspective d’angle du Complexe Industriel en lumière crépusculaire soulignant le totem d’entrée, le parvis et les brise-soleil métalliques',
        caption: 'Vue d’angle en lumière crépusculaire sur le parvis d’accueil, le totem signalétique et l’alignement paysager.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/complexe-industriel-03.png',
        alt: 'Vue diurne du Complexe Industriel montrant l’enseigne sur façade blanche, les jardinières intégrées et l’esplanade de stationnement',
        caption: 'Perspective diurne : volumétrie orthogonale sous lumière naturelle, loggia végétalisée et accès visiteurs.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/complexe-industriel-04.png',
        alt: 'Élévation frontale du Complexe Industriel mettant en valeur la passerelle centrale et l’esplanade aux drapeaux internationaux',
        caption: 'Élévation frontale : équilibre des deux corps bâtis reliés par la passerelle vitrée et parvis pavoisé.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/complexe-industriel-05.png',
        alt: 'Détail de la façade principale avec brise-soleil horizontaux métalliques, muret jaune vif et drapeaux internationaux',
        caption: 'Séquence d’entrée : brise-soleil horizontaux métalliques, mur végétalisé et soubassement identitaire jaune vif.',
        aspect: '16/9',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-zeus',
    number: '02',
    title: 'Villa ZEUS',
    subtitle: 'Résidence balnéaire méditerranéenne & volumes courbes',
    category: 'Propriété résidentielle',
    location: '',
    yearLabel: 'Résidence balnéaire contemporaine',
    surfaceLabel: '',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__f686727b.png',
    coverAlt:
      'Villa ZEUS au crépuscule : volumes blancs aux courbes fluides, façades en pierre texturée, baie vitrée à double hauteur, piscine géométrique et palmiers',
    layoutHint: 'panoramic',
    shortDescription:
      'Une villa d’inspiration méditerranéenne mariant volumes blancs aux courbes fluides, pierre texturée, baie vitrée à double hauteur et piscine géométrique à transats semi-immergés.',
    concept:
      "Pour cette luxueuse villa, nous avons conçu une architecture d'inspiration méditerranéenne qui marie la pureté de volumes blancs aux courbes fluides avec l'authenticité de façades en pierre texturée.\n\nNous avons articulé l'espace de vie principal autour d'une majestueuse baie vitrée à double hauteur, inondant l'intérieur de lumière naturelle tout en effaçant la frontière avec l'extérieur.\n\nCôté jardin, nous avons aménagé une vaste terrasse prolongée par une piscine géométrique élégante, intégrant des transats semi-immergés pour créer un véritable havre de fraîcheur.\n\nDes éléments verticaux forts, tels que les colonnes rythmiques en pierre et les claustras ajourés contemporains, viennent structurer les façades tout en offrant un jeu subtil d'ombre et de lumière.\n\nEnfin, l'intégration minutieuse de palmiers et d'une végétation verdoyante parachève notre vision d'une résidence balnéaire résolument moderne et harmonieusement ancrée dans son environnement.",
    exteriorDetails:
      'Volumes blancs aux courbes fluides et balcons en porte-à-faux associés à des façades en pierre texturée, colonnes rythmiques en pierre, claustras ajourés contemporains, vaste terrasse, piscine géométrique à transats semi-immergés et aménagement paysager de palmiers.',
    interiorDetails:
      'Espace de vie principal articulé autour d’une majestueuse baie vitrée à double hauteur inondant l’intérieur de lumière naturelle en continuité directe avec la terrasse et le jardin.',
    materials: [
      'Pierre texturée',
      'Enduit blanc courbe',
      'Claustras ajourés contemporains',
      'Vitrage double hauteur',
    ],
    spatialPrinciple:
      'Espace de vie en double hauteur ouvert sur la terrasse, la piscine géométrique et le jardin paysager.',
    climateResponse:
      'Colonnes rythmiques en pierre, claustras ajourés et porte-à-faux blancs générant un jeu subtil d’ombre et de lumière.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__f686727b.png',
        alt: 'Vue d’ensemble de la Villa ZEUS au crépuscule avec piscine, pergola, pavillon à claustras et baie vitrée à double hauteur',
        caption: 'Perspective d’ensemble : dialogue entre volumes blancs courbes, façades en pierre texturée, piscine et palmiers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__4627f630.png',
        alt: 'Terrasse et piscine géométrique de la Villa ZEUS intégrant trois transats semi-immergés face à la baie vitrée à double hauteur',
        caption: 'Terrasse et piscine géométrique prolongées par des transats semi-immergés face à l’espace de vie.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__604841ff.png',
        alt: 'Détail architectural de la Villa ZEUS mettant en scène les colonnes rythmiques en pierre, les claustras ajourés et le salon extérieur',
        caption: 'Colonnes rythmiques en pierre, claustras ajourés contemporains et transparence de la baie vitrée à double hauteur.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__eeddd743.png',
        alt: 'Élévation frontale de la Villa ZEUS dévoilant les volumes blancs aux courbes fluides, les claustras verticaux et la végétation de palmiers',
        caption: 'Élévation : pureté des courbes blanches, calepinage en pierre texturée et verticalité des claustras ajourés.',
        aspect: '16/9',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-poseidon',
    number: '03',
    title: 'Villa POSEIDON',
    subtitle: 'Réinvention vernaculaire, arche sculpturale & lanterne nocturne',
    category: 'Propriété résidentielle',
    location: 'Djerba, Tunisie',
    yearLabel: 'Architecture néo-vernaculaire',
    surfaceLabel: 'Djerba · Résidence avec piscine',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__cd946d27.png',
    coverAlt:
      'Façade nocturne de la Villa POSEIDON à Djerba : volumes géométriques blancs, arche centrale, moucharabiehs verticaux rétroéclairés, palmiers et cactus',
    layoutHint: 'landscape',
    shortDescription:
      'À Djerba, une villa blanche géométrique articulée autour d’une arche centrale, de moucharabiehs verticaux rétroéclairés, de palmiers intégrés et d’une piscine ouverte sur le séjour.',
    concept:
      "Notre projet de villa à Djerba réinvente l'architecture vernaculaire locale à travers des volumes géométriques blancs d'une pureté éclatante. Nous avons conçu la façade principale autour d'une arche centrale intimiste, magnifiée par des moucharabiehs verticaux rétroéclairés qui sculptent la lumière. L'intégration de la nature est au cœur de notre démarche, avec des palmiers majestueux émergeant directement de la structure et des cactus soulignant l'esthétique du paysage. À l'arrière, de larges baies vitrées effacent la frontière entre l'intérieur et l'extérieur, s'ouvrant généreusement sur une piscine sereine. Dès la nuit tombée, l'éclairage soigné métamorphose la résidence en une véritable lanterne architecturale, offrant une atmosphère à la fois chaleureuse et contemporaine.",
    exteriorDetails:
      'Volumes géométriques blancs d’inspiration djerbienne, arche d’entrée centrale intimiste, moucharabiehs verticaux rétroéclairés, palmiers émergeant de la structure, cactus paysagers, piscine sereine et éclairage nocturne en lanterne architecturale.',
    interiorDetails:
      'Larges baies vitrées ouvrant généreusement l’espace de vie sur la terrasse et la piscine pour effacer la frontière entre l’intérieur et l’extérieur.',
    materials: [
      'Enduit blanc architectural',
      'Moucharabiehs géométriques',
      'Vitrage panoramique',
      'Éclairage architectural intégré',
    ],
    spatialPrinciple:
      'Séquence d’entrée introvertie sous arche et moucharabiehs s’ouvrant à l’arrière sur la piscine par de larges baies vitrées.',
    climateResponse:
      'Volumes blancs solaires et moucharabiehs ajourés filtrant la lumière du jour tout en révélant un rétroéclairage chaleureux la nuit.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__1e830a36.png',
        alt: 'Vue d’ensemble côté jardin de la Villa POSEIDON montrant le palmier, les volumes blancs, les baies vitrées et la piscine',
        caption: 'Vue côté jardin : dialogue entre volumes blancs, palmier, larges baies vitrées et bassin.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__cd946d27.png',
        alt: 'Façade principale de la Villa POSEIDON de nuit avec arche centrale, moucharabiehs rétroéclairés, palmiers et cactus',
        caption: 'Façade principale à la tombée du jour : arche centrale intimiste et moucharabiehs verticaux rétroéclairés.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__02440ebf.png',
        alt: 'Détail diurne de la façade d’entrée de la Villa POSEIDON mettant en lumière le cactus, l’arche et les moucharabiehs blancs',
        caption: 'Lumière diurne sur l’entrée : pureté des volumes blancs, ombre portée du cactus et dentelle des moucharabiehs.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__b8291cd1.png',
        alt: 'Façade arrière de la Villa POSEIDON la nuit surplombant la piscine avec garde-corps en moucharabieh illuminé et salon vitré',
        caption: 'Atmosphère nocturne côté piscine : garde-corps rétroéclairé et effet de lanterne architecturale.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__5fde741a.png',
        alt: 'Façade arrière de la Villa POSEIDON de jour ouvrant le séjour sur la piscine sereine',
        caption: 'Ouverture sur la piscine : larges baies vitrées effaçant la frontière entre le salon et la terrasse.',
        aspect: '4/3',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-hades',
    number: '04',
    title: 'Villa HADES',
    subtitle: 'Architecture minérale en déclivité, terrasses cascadantes & jardin suspendu',
    category: 'Propriété résidentielle',
    location: 'Antony, France',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Antony · Toiture végétalisée & terrasses',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__1925f0b4.png',
    coverAlt:
      'Villa HADES à Antony : soubassement en pierre claire ciselée ancré dans la pente, terrasses cascadantes à garde-corps en verre cristallin et toiture sombre à lucarnes géométriques',
    layoutHint: 'landscape',
    shortDescription:
      'À Antony, une œuvre minérale ancrée dans la pente sur un soubassement en pierre claire ciselée, ponctuée de terrasses cascadantes en verre, d’une toiture végétalisée et d’une pergola en bois.',
    concept:
      "Pour notre projet à Antony, nous avons imaginé une œuvre minérale s'enracinant avec grâce dans la déclivité du paysage à travers un noble soubassement en pierre claire ciselée. S'élevant vers les cieux, le cœur immaculé de la bâtisse se coiffe d'une majestueuse toiture sombre, percée de lucarnes géométriques pour capturer la douceur de la lumière céleste. Nous avons sculpté les extérieurs en terrasses cascadantes tels des belvédères, où les garde-corps en verre cristallin reflètent la canopée et dissolvent les frontières avec l'écrin végétal. Une vaste toiture végétalisée, véritable jardin suspendu percé de lanterneaux, s'étire tel un ruban émeraude jusqu'à l'étreinte ombragée d'une délicate pergola en bois. Enfin, de généreuses baies vitrées et des jardinières suspendues aux fenêtres ponctuent cette composition fluide, invitant la nature à respirer au même rythme que nos espaces de vie intérieurs.",
    exteriorDetails:
      'Soubassement en pierre claire ciselée épousant la déclivité du terrain, terrasses cascadantes bordées de garde-corps en verre cristallin, toiture sombre à lucarnes géométriques, vaste toiture végétalisée percée de lanterneaux, pergola en bois et jardinières suspendues aux fenêtres.',
    interiorDetails:
      'De généreuses baies vitrées et des lanterneaux zénithaux baignent les espaces de vie intérieurs d’une lumière naturelle douce tout en prolongeant la vue vers les terrasses et la canopée.',
    materials: [
      'Pierre claire ciselée',
      'Toiture sombre à lucarnes',
      'Verre cristallin',
      'Toiture végétalisée & pergola bois',
    ],
    spatialPrinciple:
      'Volumes étagés suivant la déclivité naturelle du site avec terrasses en belvédères reliées par un jardin suspendu.',
    climateResponse:
      'Inertie minérale du soubassement en pierre, toiture végétalisée isolante, apport zénithal par lucarnes et pergola en bois filtrant le soleil.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__1925f0b4.png',
        alt: 'Vue d’ensemble de la Villa HADES dans la déclivité du terrain montrant le soubassement en pierre claire ciselée et les terrasses cascadantes en verre',
        caption: 'Ancrage dans la pente : soubassement en pierre claire ciselée, terrasses belvédères et garde-corps en verre cristallin.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__c3ea4561.png',
        alt: 'Détail architectural du pignon blanc, de la toiture sombre et de la terrasse en verre cristallin de la Villa HADES',
        caption: 'Rencontre des matières : pignon clair sous ombres végétales, toiture sombre et garde-corps vitré reflétant la canopée.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__ed79b38b.png',
        alt: 'Vue aérienne plongeante sur la vaste toiture végétalisée percée de lanterneaux et la pergola en bois de la Villa HADES',
        caption: 'Vue zénithale : vaste toiture végétalisée percée de lanterneaux et prolongée par la pergola en bois.',
        aspect: '9/16',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__1f211873.png',
        alt: 'Façade avant de la Villa HADES avec soubassement en pierre ciselée, porte en bois, jardinières suspendues aux fenêtres et doubles lucarnes',
        caption: 'Façade côté accès : soubassement en pierre ciselée, jardinières suspendues aux fenêtres et lucarnes géométriques.',
        aspect: '9/16',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__33fa9cd4.png',
        alt: 'Élévation latérale de la Villa HADES révélant l’équilibre entre pierre ciselée, enduit clair, verre cristallin et toiture sombre',
        caption: 'Élévation latérale : superposition minérale, jeux d’ombres des feuillages et géométrie de la toiture sombre.',
        aspect: '9/16',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'complexe-professionnel-r4',
    number: '05',
    title: 'Complexe Professionnel',
    subtitle: 'Immeuble R+4 · Porte-à-faux blancs, bois & terrasses biophiliques',
    category: 'Architecture professionnelle',
    location: '',
    yearLabel: 'Immeuble R+4 · Architecture professionnelle',
    surfaceLabel: '',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__2__b96a6bf7.png',
    coverAlt:
      'Complexe Professionnel R+4 au crépuscule : porte-à-faux horizontaux blancs, sous-faces boisées, brise-soleil verticaux, entrée angulaire vitrée et plantations en cascade',
    layoutHint: 'panoramic',
    shortDescription:
      'Un immeuble R+4 aux vastes façades vitrées rythmé par des porte-à-faux horizontaux blancs, sous-faces boisées, brise-soleil verticaux, entrée vitrée asymétrique et plantations en cascade.',
    concept:
      "Pour cet immeuble R+4, nous avons privilégié des lignes épurées et de vastes façades vitrées afin de maximiser la transparence et la lumière naturelle dans les espaces de travail.\n\nLe volume est rythmé par des porte-à-faux horizontaux blancs, contrastant élégamment avec la chaleur des sous-faces boisées et des brise-soleil verticaux qui habillent le rez-de-chaussée.\n\nL'entrée principale est marquée par une géométrie angulaire asymétrique en verre, créant une dynamique visuelle forte et un accueil contemporain depuis la rue.\n\nNous avons également tenu à intégrer une dimension biophilique avec des plantations en cascade sur chaque niveau, transformant les façades en véritables terrasses vivantes et respirantes.\n\nEnfin, la mise en lumière chaleureuse sous les corniches souligne subtilement ces strates architecturales et la végétation à la nuit tombée, affirmant la signature résolument moderne de notre approche pour ce complexe.",
    exteriorDetails:
      'Porte-à-faux horizontaux blancs à sous-faces boisées, vastes façades vitrées, brise-soleil verticaux au rez-de-chaussée, entrée principale à géométrie angulaire asymétrique en verre, plantations en cascade sur chaque niveau et éclairage chaleureux sous les corniches.',
    interiorDetails:
      'Espaces de travail baignés de lumière naturelle grâce aux vastes façades vitrées et à une transparence continue sur l’ensemble des niveaux R+4.',
    materials: [
      'Porte-à-faux blancs',
      'Sous-faces & brise-soleil bois',
      'Vitrage toute hauteur',
      'Terrasses végétalisées',
    ],
    spatialPrinciple:
      'Superposition de strates horizontales en porte-à-faux prolongées par des terrasses plantées au-dessus d’un socle rythmé de brise-soleil verticaux et d’un hall vitré asymétrique.',
    climateResponse:
      'Brise-soleil verticaux au rez-de-chaussée, protection solaire par porte-à-faux boisés et rafraîchissement biophilique par plantations en cascade.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__2__b96a6bf7.png',
        alt: 'Façade frontale du Complexe Professionnel R+4 au crépuscule avec porte-à-faux blancs, brise-soleil verticaux et plantations en cascade',
        caption: 'Façade principale R+4 : porte-à-faux horizontaux blancs, sous-faces boisées, brise-soleil verticaux et terrasses vivantes.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__3__5e463663.png',
        alt: 'Vue d’angle du Complexe Professionnel R+4 montrant l’éclairage chaleureux sous corniches et la continuité des façades vitrées',
        caption: 'Perspective d’angle : mise en lumière chaleureuse sous les corniches soulignant les strates architecturales et la végétation.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__1__be58d39e.png',
        alt: 'Vue rapprochée en lumière dorée des porte-à-faux blancs, sous-faces en bois, brise-soleil verticaux et cascade végétale du Complexe Professionnel',
        caption: 'Détail des matières : contraste entre l’enduit blanc, la chaleur des sous-faces boisées et les brise-soleil verticaux.',
        aspect: '3/4',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__4__82f69eed.png',
        alt: 'Entrée principale du Complexe Professionnel R+4 marquée par une géométrie angulaire asymétrique en verre et des palmiers illuminés',
        caption: 'Accueil depuis la rue : géométrie angulaire asymétrique en verre et dialogue avec le socle boisé.',
        aspect: '4/3',
      },
    ],
    planVariant: 'threshold',
  },
  {
    id: 'complexe-sportif-la-casa-del-padel',
    number: '06',
    title: 'Complexe Sportif — La Casa Del Padel',
    subtitle: 'Padel Club · Infrastructure sportive & design intérieur industriel',
    category: 'Architecture sportive',
    location: 'Sfax, Tunisie',
    yearLabel: 'Clubhouse & Terrains de Padel',
    surfaceLabel: 'Sfax · Architecture sportive',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__5__c1dd513f.png',
    coverAlt:
      'Façade principale du Complexe Sportif La Casa Del Padel à Sfax : bâtiment d’accueil aux lignes épurées, claire-voie verticale, larges baies vitrées et arbres alignés',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une infrastructure sportive contemporaine alliant clubhouse largement vitré ouvert sur des courts de padel arborés, design intérieur industriel contrasté sombre et jaune, et balcons panoramiques.',
    concept:
      "Pour ce nouveau Padel Club, nous avons conçu une infrastructure sportive moderne, où le bâtiment d'accueil aux lignes épurées annonce d'emblée l'ambiance dynamique du lieu.\n\nLa façade largement vitrée assure une transition fluide entre le clubhouse et les multiples courts de padel, soigneusement aménagés et arborés à l'arrière du complexe.\n\nÀ l'intérieur, nous avons pris le parti d'un design au caractère industriel, jouant sur le contraste puissant entre des plafonds et menuiseries sombres et des éléments d'un jaune éclatant.\n\nCette identité chromatique forte se matérialise à travers des agencements sur mesure, tels que l'escalier sculptural en tôle perforée ou les lavabos aux géométries audacieuses.\n\nEnfin, les sportifs bénéficient de vastes espaces de détente en balcon, dotés de grandes baies vitrées pour inonder les intérieurs de lumière naturelle et offrir des vues dégagées sur l'ensemble du site.",
    exteriorDetails:
      'Bâtiment d’accueil aux lignes épurées, portique monumental à claire-voie verticale et enseigne lumineuse, façade traversante largement vitrée vers les courts de padel aménagés et arborés, et vastes balcons à garde-corps vitrés.',
    interiorDetails:
      'Design au caractère industriel associant plafonds et menuiseries noirs à des éléments jaune éclatant, escalier sculptural en tôle perforée sur mesure, lavabos géométriques et espaces de détente baignés de lumière naturelle.',
    materials: [
      'Menuiseries & plafonds sombres',
      'Tôle perforée jaune éclatant',
      'Vitrage panoramique',
      'Enduit architectural & garde-corps verre',
    ],
    spatialPrinciple:
      'Clubhouse traversant à double niveau formant seuil entre le parvis d’accueil et l’allée arborée distribuant les courts de padel.',
    climateResponse:
      'Larges porte-à-faux abritant les terrasses et balcons en surplomb, claire-voie verticale filtrant l’ensoleillement et végétation alignée rafraîchissant l’allée centrale.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__5__c1dd513f.png',
        alt: 'Façade frontale du bâtiment d’accueil du Complexe Sportif La Casa Del Padel à Sfax avec enseigne lumineuse, claire-voie et larges vitrages',
        caption: 'Bâtiment d’accueil : lignes épurées, claire-voie verticale et transparence annonçant les terrains à l’arrière.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__6__1e926579.png',
        alt: 'Vue aérienne d’ensemble des multiples courts de padel aménagés et arborés derrière le clubhouse de La Casa Del Padel',
        caption: 'Plan de masse en perspective : transition fluide entre le clubhouse et les courts de padel aménagés et arborés.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__7__6b2f18d0.png',
        alt: 'Espace extérieur en balcon du Complexe Sportif La Casa Del Padel bordé de grandes baies vitrées noires et d’un garde-corps en verre',
        caption: 'Espace de détente en balcon : grandes baies vitrées, plafond sombre et vue dégagée vers les palmiers et courts.',
        aspect: '3/4',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__8__aacc25d9.png',
        alt: 'Vue panoramique depuis le balcon supérieur sur les courts de padel bleus et les aménagements paysagers à Sfax',
        caption: 'Belvédère sportif : vue plongeante depuis les espaces de détente sur l’ensemble des courts de padel.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__9__a2c1019e.png',
        alt: 'Intérieur du clubhouse avec plafond noir, grandes baies vitrées et escalier sculptural en tôle perforée jaune éclatant',
        caption: 'Design intérieur industriel : contraste entre plafond sombre, menuiseries noires et tôle perforée jaune éclatant.',
        aspect: '4/3',
      },
    ],
    planVariant: 'courtyard',
  },
];

export const SERVICES: StudioService[] = [
  {
    number: '01.',
    title: 'Esquisse & Conception Architecturale',
    durationHint: 'Phase initiale · Programme & Parti',
    summary:
      'Analyse approfondie du site, orientation solaire, lecture du contexte urbain ou paysager et élaboration d’un parti architectural singulier.',
    deliverables: 'Faisabilité · Esquisses volumétriques · Modélisation 3D & insertion paysagère',
    clientSteps: [
      'Visite du terrain et relevé des contraintes solaires, visuelles et réglementaires',
      'Élaboration de scénarios volumétriques et de plans de principe sur mesure',
      'Présentation en maquette numérique, coupes d’ensoleillement et intentions de matériaux',
    ],
  },
  {
    number: '02.',
    title: 'Études Techniques & Dossier d’Autorisation',
    durationHint: 'Ingénierie & Réglementation',
    summary:
      'Développement rigoureux des plans d’architecture, coordination avec les bureaux d’études structure et fluides, et constitution des dossiers réglementaires.',
    deliverables: 'Dossier de permis de bâtir · Plans d’exécution · Détails constructifs',
    clientSteps: [
      'Montage complet du dossier administratif de permis de bâtir',
      'Synthèse technique avec les ingénieurs structure, climatisation et électricité',
      'Dossier de consultation des entreprises et cahiers des prescriptions détaillés',
    ],
  },
  {
    number: '03.',
    title: 'Architecture d’Intérieur & Matérialité',
    durationHint: 'Design d’espace & Sur-mesure',
    summary:
      'Dessin complet des espaces intérieurs, conception du mobilier fixe sur mesure, sélection des pierres, bois et enduits minéraux, mise en scène de la lumière.',
    deliverables: 'Plans d’aménagement · Calepinages · Cahier de matériaux et luminaires',
    clientSteps: [
      'Dessin des cuisines, menuiseries intégrées, escaliers et pièces d’eau',
      'Sélection physique des échantillons : pierres locales, chaux, essences de bois',
      'Étude d’éclairage architectural diurne et nocturne',
    ],
  },
  {
    number: '04.',
    title: 'Direction & Suivi de Réalisation',
    durationHint: 'Exécution & Qualité d’ouvrage',
    summary:
      'Accompagnement attentif de l’exécution sur chantier afin de garantir la fidélité des proportions, la qualité d’ouvrage des artisans et le respect des délais.',
    deliverables: 'Visites de chantier · Contrôle de conformité · Réception des ouvrages',
    clientSteps: [
      'Réunions de chantier périodiques et rédaction des comptes rendus techniques',
      'Validation des prototypes sur place avec les maîtres artisans et entreprises',
      'Assistance aux opérations de réception jusqu’à la livraison de l’ouvrage',
    ],
  },
];

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: 'sfax',
    region: 'Sfax & Grand Sfax',
    tag: 'Siège du studio',
    scope: 'Études complètes, villas urbaines, réhabilitations patrimoniales et suivi hebdomadaire.',
    mapX: 60,
    mapY: 54,
  },
  {
    id: 'sahel',
    region: 'Littoral & Sahel Tunisien',
    tag: 'Mahdia · Monastir · Sousse · Hammamet',
    scope: 'Résidences côtières, demeures secondaires et projets d’hospitalité de caractère.',
    mapX: 63,
    mapY: 36,
  },
  {
    id: 'tunis',
    region: 'Grand Tunis & Cap Bon',
    tag: 'Tunis · La Marsa · Gammarth · Nabeul',
    scope: 'Architecture résidentielle contemporaine et aménagements intérieurs sur mesure.',
    mapX: 55,
    mapY: 16,
  },
  {
    id: 'sud',
    region: 'Djerba & Sud Tunisien',
    tag: 'Djerba · Zarzis · Oasis',
    scope: 'Projets en dialogue avec l’architecture vernaculaire, le climat aride et les savoir-faire locaux.',
    mapX: 66,
    mapY: 75,
  },
];
