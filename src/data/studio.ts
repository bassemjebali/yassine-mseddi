export type ProjectCategory =
  | 'Tous'
  | 'Industriel'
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
  statement: 'Nous bâtissons des rêves depuis 2013.',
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
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__43__b1c2bd17.png',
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
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__43__b1c2bd17.png',
        alt: 'Vue d’ensemble du Complexe Industriel au crépuscule avec façade blanche, panneaux noirs et éclairage chaleureux des baies vitrées',
        caption: 'Perspective principale au crépuscule : dialogue entre volumes blancs, panneaux noirs et baies vitrées illuminées.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__46__a8ae8a5b.png',
        alt: 'Élévation frontale du Complexe Industriel mettant en valeur la passerelle centrale et l’esplanade aux drapeaux internationaux',
        caption: 'Élévation frontale : équilibre des deux corps bâtis reliés par la passerelle vitrée et parvis pavoisé.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__44__4d1135f6.png',
        alt: 'Perspective d’angle du Complexe Industriel en lumière crépusculaire soulignant le totem d’entrée et les brise-soleil métalliques',
        caption: 'Vue d’angle en lumière crépusculaire sur le parvis d’accueil, le totem signalétique et l’alignement paysager.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__47__17fa422c.png',
        alt: 'Détail de la façade principale avec brise-soleil horizontaux métalliques, muret jaune vif et drapeaux internationaux',
        caption: 'Séquence d’entrée : brise-soleil horizontaux métalliques, mur végétalisé et soubassement identitaire jaune vif.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__45__9d709499.png',
        alt: 'Vue diurne du Complexe Industriel montrant l’enseigne sur façade blanche, les jardinières suspendues et l’esplanade de stationnement',
        caption: 'Perspective diurne : volumétrie orthogonale sous lumière naturelle, loggia végétalisée et accès visiteurs.',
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
