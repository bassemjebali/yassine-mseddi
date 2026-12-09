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
  aspect: '16/9' | '4/3' | '1/1' | '3/4' | '9/16';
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
  src: '/src/assets/images/hero_atelier_architecture_1796847516607.jpg',
  alt: 'Villa méditerranéenne contemporaine au crépuscule en travertin adouci, enduit à la chaux blanche, colonnade minimaliste et bassin miroir reflétant un éclairage architectural chaleureux',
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
    id: 'villa-athena',
    number: '07',
    title: 'Villa ATHENA',
    subtitle: 'Demeure néoclassique contemporaine, porche monumental & épure lumineuse',
    category: 'Propriété résidentielle',
    location: 'Tunis, Tunisie',
    yearLabel: 'Résidence néoclassique contemporaine',
    surfaceLabel: 'Tunis · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__10__d0e75e0b.png',
    coverAlt:
      'Façade symétrique blanche de la Villa ATHENA à Tunis avec porche monumental en double hauteur, hautes baies vitrées noires, balconnets en fer forgé et arbustes sculptés en spirale',
    layoutHint: 'panoramic',
    shortDescription:
      'À Tunis, une demeure d’inspiration néoclassique aux façades blanches immaculées, sculptée autour d’un porche en double hauteur, de hautes baies noires et de balconnets en fer forgé.',
    concept:
      "Pour ce projet à Tunis, nous avons conçu une demeure d'une élégance intemporelle, où la pureté immaculée des façades blanches sublime une symétrie d'inspiration néoclassique.\n\nAu cœur de cette composition, nous avons sculpté un porche majestueux en double hauteur, encadré par des lignes verticales élancées qui assoient la prestance monumentale de l'édifice.\n\nNous avons rythmé les élévations par de hautes baies vitrées aux fines menuiseries noires et de délicats balconnets en fer forgé, offrant un contraste graphique saisissant avec la clarté des murs.\n\nPour théâtraliser l'accueil, nous avons disposé de nobles arbustes sculptés en spirale de part et d'autre du large seuil vitré, mariant la rigueur architecturale à la douceur végétale.\n\nCette réalisation s'affirme ainsi comme un écrin de sérénité urbaine, fusionnant avec subtilité la majesté de l'héritage classique et l'épure d'une modernité lumineuse.",
    exteriorDetails:
      'Façades blanches immaculées à symétrie néoclassique, porche monumental en double hauteur encadré de lignes verticales élancées, hautes baies vitrées à fines menuiseries noires, balconnets en fer forgé et arbustes sculptés en spirale flanquant le seuil vitré.',
    interiorDetails:
      'Intérieurs lumineux prolongés par des boiseries à moulures classiques, salon courbe apaisant, cuisine ouverte intégrée, foyer contemporain, suite parentale et dressing sur mesure aux tons minéraux.',
    materials: [
      'Enduit blanc architectural',
      'Menuiseries fines noires',
      'Fer forgé & corniches moulurées',
      'Pierre claire & chêne naturel',
    ],
    spatialPrinciple:
      'Composition axiale symétrique centrée sur un porche en double hauteur ouvrant sur des pièces de réception traversantes baignées de lumière.',
    climateResponse:
      'Porche profond en double hauteur abritant l’entrée vitrée et hautes baies vitrées optimisant l’éclairage naturel dans l’épaisseur des façades.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__10__d0e75e0b.png',
        alt: 'Façade principale symétrique de la Villa ATHENA à Tunis : porche double hauteur, baies noires, fer forgé et topiaires en spirale',
        caption: 'Façade principale : symétrie néoclassique blanche, porche monumental en double hauteur et seuil végétal en spirale.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__11__7e76015c.png',
        alt: 'Séjour lumineux de la Villa ATHENA associant moulures murales blanches, canapé courbe, table minérale et lustre noir graphique',
        caption: 'Réception & salon : dialogue entre moulures classiques, mobilier organique et lumière filtrée.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__12__fa6f930e.png',
        alt: 'Vue d’ensemble du séjour et de la cuisine ouverte de la Villa ATHENA avec cheminée et parquet en chevrons clairs',
        caption: 'Perspective intérieure : continuité entre le salon, la cheminée contemporaine et la cuisine vitrée.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__13__4e07f452.png',
        alt: 'Espace repas intégré avec banquette sur mesure, menuiseries blanches à moulures et accès lumineux vers la baie vitrée',
        caption: 'Espace repas sur mesure : banquette encastrée, boiseries moulurées et transition vers le séjour.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__14__2ce952f2.png',
        alt: 'Suite parentale et dressing de la Villa ATHENA mêlant pierre terrazzo claire, boiseries chaleureuses et suspensions sculpturales',
        caption: 'Suite & dressing : pierre claire, menuiseries en bois naturel et lignes lumineuses intégrées au plafond.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__15__dedb1d29.png',
        alt: 'Détail architectural de voûtes moulurées et chapiteaux corinthiens exprimant l’héritage classique réinterprété de la Villa ATHENA',
        caption: 'Écriture classique : précision des moulures, voûtes d’arête et chapiteaux sculptés en dialogue avec la modernité.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-dionysos',
    number: '17',
    title: 'Villa DIONYSOS',
    subtitle: 'Demeure de plain-pied, arches douces & moucharabiehs vert céladon',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__80__401c4c57.png',
    coverAlt:
      'Façade principale de la Villa DIONYSOS à Sfax : demeure blanche de plain-pied aux arches douces, auvents et moucharabiehs vert céladon avec cactus et roches brutes',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une villa de plain-pied d’un blanc immaculé mêlant arches douces, auvents et moucharabiehs vert céladon, scénographie aride de cactus et roches brutes, et piscine rectiligne.',
    concept:
      'Pour ce projet à Sfax, nous avons imaginé une demeure de plain-pied d\'une pureté éclatante, fusionnant le minimalisme contemporain et l\'âme de l\'architecture méditerranéenne.\n\nLes façades d\'un blanc immaculé sont subtilement rythmées par des arches douces et de délicats auvents soulignant les ouvertures extérieures.\n\nDe superbes moucharabiehs métalliques aux motifs traditionnels et des garde-corps géométriques, teintés d\'un vert céladon, apportent une touche de raffinement artisanal.\n\nL\'ancrage de la villa est sublimé par une scénographie végétale aride, mêlant majestueux cactus et roches brutes disposés au pied des murs pour un effet oasis.\n\nÀ l\'arrière, de larges baies vitrées effacent les limites de l\'intérieur pour s\'ouvrir sur un jardin serein bordant le miroir rafraîchissant d\'une piscine rectiligne.',
    exteriorDetails:
      'Architecture de plain-pied en enduit blanc immaculé, arches douces, auvents en métal vert céladon, moucharabiehs traditionnels et garde-corps géométriques assortis, compositions minérales de roches brutes, figuiers de Barbarie et cactus colonnaires.',
    interiorDetails:
      'Vastes pièces de vie lumineuses de plain-pied ouvrant généreusement à l’arrière sur la loggia voûtée, le jardin paysager et la piscine rectiligne par de larges baies vitrées sans seuil.',
    materials: [
      'Enduit blanc immaculé',
      'Métal thermolaqué vert céladon',
      'Vitrages clairs toute hauteur',
      'Roches brutes & gravier minéral',
    ],
    spatialPrinciple:
      'Organisation horizontale de plain-pied articulant un seuil minéral protégé par des moucharabiehs vert céladon et une aile arrière largement ouverte sur la loggia cintrée et le bassin.',
    climateResponse:
      'Auvents protecteurs et moucharabiehs filtrant la lumière du sud, inertie des façades blanches épaisses, flore xérophyte peu gourmande en eau et fraîcheur du bassin rectiligne.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__80__401c4c57.png',
        alt: 'Façade d’accueil de la Villa DIONYSOS à Sfax : enduit blanc, arches douces, auvents, moucharabiehs et garde-corps vert céladon devant un jardin de cactus et roches brutes',
        caption: 'Façade principale : minimalisme immaculé animé par les auvents, moucharabiehs et garde-corps vert céladon.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__81__bf5049cc.png',
        alt: 'Loggia d’angle à doubles arches ouvrant sur la piscine rectiligne et l’arbre central de la Villa DIONYSOS',
        caption: 'Loggia d’angle : salon extérieur ombragé sous deux arches pures face à la piscine et son arbre d’ornement.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__82__6397233a.png',
        alt: 'Élévation côté jardin et piscine de la Villa DIONYSOS avec larges baies vitrées sous auvents vert céladon et cactus adossé aux roches',
        caption: 'Ouverture sur le bassin : larges baies vitrées abritées d’auvents céladon le long de la piscine rectiligne.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__83__9e39375a.png',
        alt: 'Vue d’angle extérieure de la Villa DIONYSOS mettant en valeur le parvis minéral, les grilles ornementales vert céladon et les cactus sculpturaux',
        caption: 'Angle d’approche : jeu de volumes blancs, moucharabiehs vert céladon et scénographie aride.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__84__72612400.png',
        alt: 'Perspective d’angle sur la façade d’entrée de la Villa DIONYSOS révélant les moucharabiehs métalliques vert céladon, les pas japonais et le jardin de cactées',
        caption: 'Détail des façades : moucharabiehs géométriques et auvents vert céladon ponctuant la composition minérale.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-hephaistos',
    number: '21',
    title: 'Villa HEPHAISTOS',
    subtitle: 'Inspiration arabo-andalouse, coupole centrale & arcs brisés',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__100__7acac845.png',
    coverAlt:
      'Façade principale de la Villa HEPHAISTOS à Sfax : volumes blancs épurés couronnés d’une coupole centrale, entrée en arc brisé, moucharabiehs verticaux et solives en bois',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une villa d’inspiration arabo-andalouse associant volumes blancs, coupole centrale, ouvertures en arc brisé à ferronneries sombres, boiseries chaleureuses et piscine en cœur d’îlot.',
    concept:
      'Pour ce projet à Sfax, nous avons ravivé l\'âme de l\'architecture arabo-andalouse en fusionnant des volumes blancs épurés avec la majesté intemporelle d\'une coupole centrale.\n\nLes façades sont délicatement rythmées par des ouvertures en arc brisé, habillées de ferronneries sombres ouvragées qui filtrent la lumière avec poésie.\n\nLe contraste minéral de l\'enduit immaculé est savamment réchauffé par l\'intégration de boiseries, telles que les moucharabiehs verticaux et les solives apparentes.\n\nL\'entrée majestueuse, soulignée par ces détails texturés, annonce un espace de vie intime qui s\'ouvre largement sur une généreuse piscine, rappelant la sérénité des patios traditionnels.\n\nCette réalisation incarne notre volonté de concevoir un havre de paix contemporain qui célèbre le riche héritage vernaculaire tout en s\'ancrant sereinement dans son écrin végétal.',
    exteriorDetails:
      'Volumes blancs épurés couronnés d’une coupole centrale et d’acrotères à garde-corps ajourés, ouvertures en arc brisé équipées de ferronneries sombres ouvragées, hauts moucharabiehs verticaux et solives apparentes en bois sombre, allée d’entrée paysagée et piscine en cœur de jardin.',
    interiorDetails:
      'Espaces de vie intimes placés sous l’axe lumineux de la coupole et s’ouvrant sans rupture sous le grand arc brisé de la terrasse abritée et de la pergola en bois face au bassin.',
    materials: [
      'Enduit blanc immaculé',
      'Ferronnerie sombre ouvragée',
      'Bois sombre & solives apparentes',
      'Pierre claire & mosaïque bleue',
    ],
    spatialPrinciple:
      'Axe solennel traversant depuis le porche d’entrée en arc brisé sous la coupole centrale jusqu’au salon extérieur abrité ouvrant sur la piscine.',
    climateResponse:
      'Moucharabiehs verticaux en bois filtrant la lumière rasante, débords de solives et arcades profondes ombrageant les ouvertures, inertie des façades blanches et fraîcheur du bassin.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__100__7acac845.png',
        alt: 'Façade principale symétrique de la Villa HEPHAISTOS à Sfax avec coupole centrale, porche en arc brisé, moucharabiehs en bois et fenêtres jumelées',
        caption: 'Façade d’entrée : symétrie arabo-andalouse entre coupole, arc brisé, boiseries et ferronneries sombres.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202626.129_7287b670.png',
        alt: 'Vue d’angle latérale de la Villa HEPHAISTOS mettant en scène les solives en bois apparentes, le moucharabieh vertical toute hauteur et l’alcôve en arc brisé',
        caption: 'Détail des façades : solives apparentes, hauts moucharabiehs verticaux et jardin aux palmiers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202637.053_388f73ee.png',
        alt: 'Élévation arrière de la Villa HEPHAISTOS tournée vers la piscine avec grand arc brisé abritant le salon d’été, pergola en bois et coupole blanche',
        caption: 'Côté piscine : grand arc brisé, salon d’été sous solives apparentes et coupole couronnant le volume.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202641.246_03449a6b.png',
        alt: 'Perspective oblique depuis la rue sur l’ensemble des volumes blancs, les baies en arc brisé à ferronneries et les palmiers de la Villa HEPHAISTOS',
        caption: 'Perspective sur rue : lecture continue des volumes blancs, des arcs brisés et du couronnement ajouré.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202646.124_01ff6bdd.png',
        alt: 'Façade latérale épurée de la Villa HEPHAISTOS rythmée par quatre baies en arc brisé, solives en bois, moucharabieh vertical et palmiers élancés',
        caption: 'Élévation latérale : dialogue graphique des ombres des solives, des arcs brisés et de la végétation.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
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
  {
    id: 'villa-hermes',
    number: '08',
    title: 'Villa HERMES',
    subtitle: "Maison d'hôtes minérale, terrasses successives & bassin azur suspendu",
    category: 'Propriété résidentielle',
    location: 'Testour, Tunisie',
    yearLabel: "Maison d'hôtes",
    surfaceLabel: "Testour · Maison d'hôtes",
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__16__56e641a5.png',
    coverAlt:
      "Vue aérienne au crépuscule de la Villa HERMES à Testour : volumes géométriques en pierre brute et enduit immaculé en terrasses autour d'un long bassin azur, oliviers et cactées",
    layoutHint: 'landscape',
    shortDescription:
      "Dans les hauteurs de Testour, une maison d'hôtes minérale en pierre brute et enduit immaculé épousant la pente en terrasses autour d'un bassin azur suspendu.",
    concept:
      "Pour notre maison d'hôtes dans les hauteurs de Testour, nous avons sculpté un havre de paix minéral qui épouse avec humilité la rudesse majestueuse du paysage montagneux.\n\nNous avons paré les volumes géométriques d'une peau de pierre brute et d'enduit immaculé, créant un dialogue vibrant entre la rugosité de la roche et la clarté de la lumière.\n\nSe déployant en terrasses successives, notre architecture accompagne la déclivité naturelle pour dévoiler un long bassin azur suspendu au cœur d'une oasis d'oliviers et de cactées.\n\nDès le crépuscule, de majestueux escaliers s'illuminent doucement pour guider le voyageur vers un seuil énigmatique, encadré de monolithes de pierre et couronné de bois sombre.\n\nNous avons conçu cette retraite silencieuse comme une véritable ode à la terre, une invitation à s'imprégner de la nature sauvage depuis l'écrin protecteur d'une œuvre intemporelle.",
    exteriorDetails:
      "Volumes géométriques habillés de pierre brute locale et d'enduit immaculé, déploiement en terrasses suivant la déclivité montagneuse, long bassin azur suspendu parmi oliviers et cactées, et escaliers illuminés menant à un seuil encadré de monolithes de pierre et couronné de bois sombre.",
    interiorDetails:
      "Espaces d'accueil et suites ouverts sur les terrasses minérales par de larges baies vitrées noires, prolongeant la quiétude et la lumière naturelle du paysage de Testour.",
    materials: [
      'Pierre brute locale',
      'Enduit immaculé',
      'Bois sombre & menuiseries noires',
      'Bassin azur & pierre sèche',
    ],
    spatialPrinciple:
      "Composition en restanques suivant la pente naturelle autour d'un bassin central reliant le pavillon haut et les volumes d'accueil en pierre.",
    climateResponse:
      'Inertie thermique de la pierre brute, auvents minéraux abritant les terrasses, microclimat rafraîchissant du bassin et végétation adaptée d’oliviers et de cactées.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__16__56e641a5.png',
        alt: "Vue d'ensemble en surplomb au crépuscule de la Villa HERMES à Testour montrant les terrasses en pierre brute, l'enduit blanc et le long bassin azur",
        caption: "Vue d'ensemble en terrasses : dialogue entre pierre brute, enduit immaculé et bassin azur au cœur d'une oasis d'oliviers et de cactées.",
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__17__da554712.png',
        alt: "Terrasse belvédère en pierre brute de la Villa HERMES bordée d'oliviers et de cactées face au paysage montagneux de Testour",
        caption: 'Terrasse & solarium : soubassement de pierre brute, pavillon en enduit clair, olivier centenaire et cactées face aux reliefs.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__18__cc580e41.png',
        alt: "Escaliers illuminés au crépuscule guidant vers le seuil d'entrée de la Villa HERMES encadré de monolithes de pierre et couronné de bois sombre",
        caption: 'Seuil crépusculaire : escaliers doucement éclairés conduisant entre deux monolithes de pierre brute vers la porte en bois sombre.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__19__f4f56ac1.png',
        alt: "Façade d'accueil de la Villa HERMES en pierre brute et enduit clair rythmée de fentes verticales et d'escaliers vers les niveaux supérieurs",
        caption: "Parvis d'accueil : façade minérale percée de fentes lumineuses, pierre brute et escaliers amorçant l'ascension des terrasses.",
        aspect: '4/3',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-apollon',
    number: '09',
    title: 'Villa APOLLON',
    subtitle: 'Demeure classique en symétrie, rotonde, parterres géométriques & pavillon d’été',
    category: 'Propriété résidentielle',
    location: 'Rtiba, Tunisie',
    yearLabel: 'Domaine résidentiel classique',
    surfaceLabel: 'Rtiba · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__20__1b7259b8.png',
    coverAlt:
      'Façade principale symétrique de la Villa APOLLON dans les collines de Rtiba : toitures en tuiles sombres, arcades blanches, balcons en fer forgé et fontaine en cascade',
    layoutHint: 'panoramic',
    shortDescription:
      'Dans les collines de Rtiba, un domaine d’inspiration classique coiffé de tuiles sombres associant façade symétrique à arcades, fontaine en cascade, parterres géométriques, rotonde, pergola, piscine azur et pavillon d’été.',
    concept:
      "Pour ce domaine niché dans les collines verdoyantes de Rtiba, nous avons imaginé une demeure majestueuse d'inspiration classique, couronnée d'élégantes toitures en tuiles sombres.\n\nLa façade principale s'élève dans une symétrie immaculée, rythmée par de douces arcades et magnifiée par une fontaine spectaculaire en cascade qui théâtralise l'accueil.\n\nNous avons sculpté le paysage environnant en de somptueux parterres géométriques, sublimés par l'éclat poétique d'un majestueux jacaranda aux fleurs bleutées.\n\nÀ l'arrière, l'architecture s'adoucit grâce à une élégante rotonde surmontée d'un balcon, prolongeant les espaces de vie vers une délicate pergola à colonnade.\n\nCe havre de quiétude s'épanouit enfin autour d'une longue piscine azur et d'un pavillon d'été convivial abritant un comptoir extérieur, parachevant notre vision d'une retraite idyllique.",
    exteriorDetails:
      'Façade principale symétrique immaculée rythmée par de douces arcades, toitures en tuiles sombres à corniches moulurées, fontaine spectaculaire en cascade, parterres géométriques paysagés autour d’un jacaranda en fleurs, rotonde arrière surmontée d’un balcon, pergola à colonnade, longue piscine azur et pavillon d’été avec comptoir extérieur.',
    interiorDetails:
      'Pièces de réception lumineuses ouvertes par de hautes baies cintrées et verrières noires vers la fontaine d’accueil, la rotonde et les terrasses sur la piscine.',
    materials: [
      'Enduit blanc classique',
      'Toitures en tuiles sombres',
      'Pierre claire & corniches moulurées',
      'Menuiseries noires & fer forgé',
    ],
    spatialPrinciple:
      'Composition axiale symétrique articulant un parvis solennel à fontaine vers des jardins en parterres géométriques, une rotonde ouvrant sur la pergola, la piscine azur et le pavillon d’été.',
    climateResponse:
      'Débords de toitures en tuiles sombres, loggias et arcades ombragées, pergola à colonnade filtrant le soleil estival et fraîcheur végétale et aquatique de la fontaine et du bassin.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__20__1b7259b8.png',
        alt: 'Façade principale symétrique de la Villa APOLLON à Rtiba avec arcades d’entrée, tuiles sombres, garde-corps en fer forgé et fontaine en cascade',
        caption: 'Façade principale : symétrie immaculée, arcades d’accueil, toitures en tuiles sombres et fontaine en cascade.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__21__665b09ff.png',
        alt: 'Plan de masse aérien de la Villa APOLLON montrant la fontaine frontale, les toitures sombres, les parterres géométriques, la rotonde, la pergola, la piscine et le pavillon d’été',
        caption: 'Plan de masse zénithal : articulation entre parvis, parterres géométriques, rotonde, pergola à colonnade et bassin.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__22__496c770c.png',
        alt: 'Vue d’ensemble sur les parterres géométriques, la rotonde arrière surmontée d’un balcon, le jacaranda fleuri et la pergola de la Villa APOLLON',
        caption: 'Jardins & rotonde : parterres géométriques taillés face à la rotonde, au jacaranda bleuté et à la pergola.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__23__dd524d92.png',
        alt: 'Élévation frontale de la Villa APOLLON au crépuscule avec éclairage architectural et jets de la fontaine en cascade',
        caption: 'Mise en lumière frontale : arcades illuminées, baies cintrées et fontaine théâtralisant l’accueil.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__24__2d6edbb8.png',
        alt: 'Façade arrière de la Villa APOLLON s’ouvrant sur la longue piscine azur et la pergola à colonnade sous le jacaranda',
        caption: 'Côté piscine : façade arrière rythmée d’arcades ouvrant vers la longue piscine azur et la pergola à colonnade.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__25__551c6cc4.png',
        alt: 'Pavillon d’été de la Villa APOLLON sous toiture en tuiles sombres abritant un grand comptoir extérieur en pierre claire',
        caption: 'Pavillon d’été : toiture en tuiles sombres, large arche et comptoir extérieur convivial pour recevoir.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__26__455d9f59.png',
        alt: 'Perspective paysagère de la Villa APOLLON sur les doubles parterres géométriques, la rotonde à balcon, le jacaranda et la pergola',
        caption: 'Composition paysagère : perspective dans l’axe des parterres géométriques vers la rotonde et les collines de Rtiba.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__27__b677bcd1.png',
        alt: 'Vue en perspective trois-quarts de la façade avant, de l’allée d’accès, de la pergola latérale et de la fontaine de la Villa APOLLON',
        caption: 'Perspective latérale : insertion de la demeure classique dans les collines verdoyantes de Rtiba.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__28__f29e9688.png',
        alt: 'Vue aérienne plongeante sur la façade principale de la Villa APOLLON, la fontaine circulaire, le parvis et les jardins',
        caption: 'Vue plongeante sur le domaine : équilibre des toitures sombres, du parvis d’honneur et des jardins structurés.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-artemis',
    number: '10',
    title: 'Villa ARTEMIS',
    subtitle: 'Volumes blancs immaculés, claustras ajourés & arcades ombragées',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Architecture méditerranéenne contemporaine',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__4fc37227.png',
    coverAlt:
      'Façade d’entrée de la Villa ARTEMIS à Sfax : volumes épurés d’un blanc immaculé, arche d’accueil et grand claustra ajouré réinterprétant les moucharabiehs',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une composition épurée de volumes blancs texturés animée par des claustras ajourés, de profondes arcades ombragées, des palmiers et un bassin rectiligne.',
    concept:
      "Pour notre projet à Sfax, nous avons imaginé une composition épurée de volumes d'un blanc immaculé, rendant un hommage poétique à l'architecture méditerranéenne.\n\nDès l'entrée, un subtil jeu de pleins et de vides se dévoile à travers des claustras ajourés, réinterprétant avec modernité la délicate dentelle des moucharabiehs traditionnels.\n\nNous avons adouci la rigueur géométrique des façades par de profondes arcades ombragées, créant des espaces de vie intimes qui dialoguent généreusement avec l'extérieur.\n\nAu cœur de cet écrin minéral, la nature s'affirme avec majesté à travers de nobles palmiers qui se reflètent dans les eaux sereines d'un bassin rectiligne.\n\nLa lumière du sud vient ainsi sculpter la texture brute des murs tout au long de la journée, transformant cette résidence en une véritable oasis de tranquillité intemporelle.",
    exteriorDetails:
      'Composition épurée de volumes blancs texturés, grand claustra ajouré en façade d’entrée et frises de moucharabiehs contemporains, profondes arcades ombragées ouvrant sur le jardin, nobles palmiers et bassin rectiligne aux eaux sereines.',
    interiorDetails:
      'Espaces de vie intimes prolongés vers les galeries sous arcades et le bassin par de larges baies vitrées aux fines menuiseries noires captant la lumière du sud.',
    materials: [
      'Enduit blanc texturé',
      'Claustras & moucharabiehs géométriques',
      'Arcades maçonnées ombragées',
      'Menuiseries fines noires',
    ],
    spatialPrinciple:
      'Jeu de pleins et de vides filtré par claustras dès l’entrée, articulé autour de galeries voûtées et d’un bassin rectiligne au cœur du jardin.',
    climateResponse:
      'Inertie des murs blancs épais, profondeur protectrice des arcades ombragées, ventilation et lumière tamisée à travers les claustras ajourés.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__4fc37227.png',
        alt: 'Façade principale de la Villa ARTEMIS à Sfax : volumes blancs immaculés, seuil voûté en arche et claustra ajouré monumental',
        caption: 'Accueil sur rue : volumes blancs épurés, arche d’entrée intimiste et claustra ajouré en dentelle géométrique.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__7e4aea27.png',
        alt: 'Galerie sous de profondes arcades blanches ombragées baignées de lumière douce dans la Villa ARTEMIS',
        caption: 'Galerie d’arcades : succession d’arches profondes adoucissant la géométrie des façades et filtrant la lumière.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__ce3413bd.png',
        alt: 'Mur blanc texturé percé d’un claustra ajouré vertical face au palmier et au bassin rectiligne de la Villa ARTEMIS',
        caption: 'Écrin minéral & palmier : texture brute des murs blancs, faille en moucharabieh et perspective vers le bassin.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__ee19a5ad.png',
        alt: 'Élévation longitudinale de la Villa ARTEMIS côté jardin avec arcade d’angle, baie vitrée noire et bande verticale ajourée',
        caption: 'Lumière du sud : jeu d’ombres portées sur l’enduit texturé, loggia voûtée et claustra vertical.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__d77e4003.png',
        alt: 'Triple arcade ombragée s’ouvrant sur le salon extérieur et le bassin rectiligne de la Villa ARTEMIS sous une frise de claustras',
        caption: 'Salon sous arcades : dialogue direct entre les espaces de vie intimes, la frise ajourée et le bassin rectiligne.',
        aspect: '4/3',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-hera',
    number: '11',
    title: 'Villa HERA',
    subtitle: 'Élégance néoclassique en stuc crème, pilastres ornés & pergola sur piscine',
    category: 'Propriété résidentielle',
    location: 'Tunis, Tunisie',
    yearLabel: 'Résidence néoclassique',
    surfaceLabel: 'Tunis · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__39aaa2f1.png',
    coverAlt:
      'Façade principale symétrique de la Villa HERA à Tunis en stuc crème avec pilastres ornés, balcons en fer forgé, blason sommitale, topiaires en spirale et garage intégré',
    layoutHint: 'landscape',
    shortDescription:
      'À Tunis, une demeure néoclassique symétrique en stuc crème rehaussée de pilastres ornés, balustrades en fer forgé, blason sculpté, piscine rectangulaire, pergola blanche, topiaires en spirale et cyprès.',
    concept:
      "Ce magnifique projet de villa à Tunis incarne l'élégance néoclassique intemporelle, se distinguant par ses façades symétriques en stuc crème rehaussées de colonnes monumentales et de pilastres ornés.\n\nLes détails raffinés abondent, notamment les balustrades en fer forgé travaillées sur les balcons, les corniches sculptées complexes et un blason décoratif au sommet de la façade.\n\nDe vastes fenêtres et portes-fenêtres à la française, encadrées de noir, percent la façade pour inonder l'intérieur de lumière, offrant un contraste élégant avec l'enduit clair.\n\nÀ l'arrière, la villa s'ouvre sur un espace de détente luxueux comprenant une piscine rectangulaire, une pergola blanche et un aménagement paysager soigné avec des topiaires en spirale et des cyprès.\n\nCe projet allie harmonieusement la grandeur architecturale classique au confort moderne haut de gamme, complété par un garage intégré et des allées propres.",
    exteriorDetails:
      'Façades symétriques en stuc crème, colonnes monumentales et pilastres cannelés ornés, balustrades en fer forgé travaillées, corniches sculptées, blason décoratif sommitale, garage intégré, allées minérales, piscine rectangulaire, pergola blanche, topiaires en spirale et cyprès.',
    interiorDetails:
      'Vastes fenêtres et portes-fenêtres à la française encadrées de noir inondant les pièces de réception de lumière naturelle dans un contraste raffiné avec l’enduit clair.',
    materials: [
      'Stuc crème architectural',
      'Colonnes, pilastres & corniches sculptées',
      'Fer forgé & menuiseries noires',
      'Dallage minéral & pergola blanche',
    ],
    spatialPrinciple:
      'Composition axiale symétrique articulant le parvis d’honneur et le garage intégré vers un jardin arrière structuré autour de la colonnade, de la pergola et de la piscine rectangulaire.',
    climateResponse:
      'Portique à colonnes abritant les baies arrière, pergola blanche filtrant l’ensoleillement estival et haies de cyprès structurant l’intimité du jardin.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__39aaa2f1.png',
        alt: 'Façade avant symétrique de la Villa HERA à Tunis : stuc crème, pilastres ornés, balcons en fer forgé, blason décoratif et garage intégré',
        caption: 'Façade principale : symétrie en stuc crème, pilastres ornés, blason sommitale, topiaires en spirale et allée vers le garage intégré.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__bfc4edce.png',
        alt: 'Façade arrière de la Villa HERA avec colonnes monumentales, sculpture en niche, balcon en fer forgé et piscine rectangulaire',
        caption: 'Façade côté jardin : colonnes monumentales, balcon travaillé en fer forgé et bassin rectangulaire dans l’axe central.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__88e40e4f.png',
        alt: 'Vue d’ensemble frontale de la Villa HERA soulignant le contraste des portes-fenêtres encadrées de noir et des corniches sculptées',
        caption: 'Élévation d’honneur : contraste graphique des menuiseries noires sur l’enduit clair et corniches complexes.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__7f362039.png',
        alt: 'Perspective trois-quarts arrière de la Villa HERA dévoilant la piscine rectangulaire, la pergola blanche et les cyprès',
        caption: 'Espace de détente : piscine rectangulaire bordée d’une pergola blanche, topiaires en spirale et alignement de cyprès.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__58df7e4e.png',
        alt: 'Vue d’angle de la façade d’entrée et du pignon latéral de la Villa HERA avec allées propres et garage intégré',
        caption: 'Perspective latérale : retour des pilastres ornés, allées soignées, topiaires et intégration du garage.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__ffeb4246.png',
        alt: 'Détail frontal complet de la Villa HERA mettant en scène les balcons en fer forgé, le parvis minéral et les topiaires en spirale',
        caption: 'Écriture classique : équilibre des baies à la française, jardinières en pierre et composition symétrique du parvis.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__8a54b49e.png',
        alt: 'Vue symétrique du portique arrière de la Villa HERA surplombant la piscine rectangulaire et le salon sous pergola',
        caption: 'Axe du jardin : portique double colonne ouvrant directement les réceptions sur l’eau calme du bassin.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-demeter',
    number: '12',
    title: 'Villa DEMETER',
    subtitle: 'Volumes cubiques en front de mer, pierre grise texturée & belvédère sur piscine',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Front de mer · Résidence contemporaine',
    surfaceLabel: 'Sfax · Front de mer',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__9f42cb24.png',
    coverAlt:
      'Vue architecturale de la Villa DEMETER en front de mer à Sfax : volumes cubiques blancs imbriqués, pierre grise texturée à failles éclairées et claustras en bois',
    layoutHint: 'panoramic',
    shortDescription:
      'En front de mer à Sfax, une villa contemporaine imbriquant volumes cubiques blancs, pierre grise texturée à failles verticales éclairées, claustras en bois, garde-corps en verre et monumentales baies sur piscine.',
    concept:
      "Pour ce projet de villa en front de mer à Sfax, nous avons composé une architecture résolument contemporaine, jouant sur l'imbrication audacieuse de volumes cubiques d'une blancheur immaculée.\n\nNous avons ancré la demeure dans son environnement par un élégant habillage en pierre grise texturée, contrastant subtilement avec la transparence des garde-corps en verre et la chaleur des claustras en bois.\n\nLa façade principale s'anime grâce à des failles verticales sombres et un éclairage architectural rasant qui théâtralise la rugosité de la matière minérale.\n\nTotalement tournée vers l'horizon marin, l'élévation arrière se dématérialise grâce à de monumentales baies vitrées, effaçant la frontière entre les espaces de vie et la sérénité de la longue piscine.\n\nCette réalisation incarne notre vision d'un luxueux belvédère épuré, pensé comme un havre de paix où la lumière naturelle sculpte l'espace tout au long de la journée.",
    exteriorDetails:
      'Imbrication de volumes cubiques blancs, habillage en pierre grise texturée animé de failles verticales sombres et éclairage rasant, claustras en bois chaleureux, garde-corps en verre, monumentales baies vitrées vers l’horizon marin et longue piscine.',
    interiorDetails:
      'Escalier et palier contemporains mêlant marches en bois massif, parements en marbre veiné et chêne rainuré, garde-corps en verre minimalistes et vastes baies vitrées ouvertes sur la piscine.',
    materials: [
      'Pierre grise texturée',
      'Enduit blanc cubique',
      'Claustras & marches bois',
      'Verre transparent & marbre veiné',
    ],
    spatialPrinciple:
      'Masses cubiques ancrées côté accès par un mur bouclier en pierre grise à failles verticales s’ouvrant largement à l’arrière sur la mer et la longue piscine.',
    climateResponse:
      'Casquettes et porte-à-faux sombres protégeant les terrasses hautes, claustras bois filtrant l’ensoleillement latéral et inertie minérale de la pierre face aux brises marines.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__9f42cb24.png',
        alt: 'Vue d’angle de la Villa DEMETER en front de mer à Sfax montrant l’imbrication des volumes blancs, le parement en pierre grise texturée, les claustras bois et l’éclairage rasant',
        caption: 'Composition d’ensemble : imbrication de volumes cubiques blancs, pierre grise texturée, claustras en bois et casquette sombre.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__83aa21f5.png',
        alt: 'Perspective de l’entrée latérale de la Villa DEMETER révélant le rythme des failles verticales dans la pierre grise et les brise-soleil bois',
        caption: 'Séquence d’approche : éclairage rasant sur la matière minérale, terrasse végétalisée et claustras en bois.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__48__c273a63a.png',
        alt: 'Élévation arrière tournée vers la mer de la Villa DEMETER : monumentales baies vitrées, longue piscine, garde-corps en verre et salon extérieur',
        caption: 'Belvédère sur l’horizon : monumentales baies vitrées dématérialisant l’arrière face à la longue piscine.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__49__95d18c41.png',
        alt: 'Façade latérale en pierre grise texturée de la Villa DEMETER percée de fentes vitrées verticales avec vue sur le front de mer',
        caption: 'Façade minérale : failles vitrées, appliques d’éclairage rasant et horizon marin en contrepoint.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__50__8941ea4f.png',
        alt: 'Façade principale de la Villa DEMETER à Sfax animée d’une faille verticale sombre, mur en pierre texturée, claustras en bois et garde-corps en verre',
        caption: 'Façade principale : faille verticale sombre, claustras en bois, garde-corps vitré et soubassement minéral éclairé.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__51__d1687d98.png',
        alt: 'Palier intérieur et escalier en bois de la Villa DEMETER associant marbre veiné, porte rainurée en bois et garde-corps en verre transparent',
        caption: 'Matérialité intérieure : dialogue entre marches en bois chaleureux, marbre veiné et garde-corps en verre.',
        aspect: '16/9',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-hestia',
    number: '13',
    title: 'Villa HESTIA',
    subtitle: 'Épure néo-vernaculaire en bord de mer, arêtes arrondies & ferronneries azur',
    category: 'Propriété résidentielle',
    location: 'Chaffar, Tunisie',
    yearLabel: 'Bord de mer · Néo-vernaculaire',
    surfaceLabel: 'Chaffar · Bord de mer',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__52__aba5c2f9.png',
    coverAlt:
      'Villa HESTIA en bord de mer à Chaffar : volumes blancs lisses aux arêtes doucement arrondies, portail et ferronneries bleu azur, bougainvilliers fuchsia et palmier',
    layoutHint: 'panoramic',
    shortDescription:
      'En bord de mer à Chaffar, une villa néo-vernaculaire blanche aux arêtes arrondies, ponctuée de ferronneries bleu azur, médaillons muraux, bougainvilliers fuchsia, salon sous arche et bassin voûté.',
    concept:
      "Ce projet de villa en bord de mer à Chaffar propose une réinterprétation épurée de l'architecture vernaculaire, caractérisée par des volumes d'un blanc immaculé aux arêtes doucement arrondies.\n\nLes façades lisses sont rythmées par de superbes menuiseries et ferronneries bleu azur, mettant en valeur des portes cintrées et de délicats médaillons muraux qui célèbrent l'héritage méditerranéen.\n\nLa rigueur minérale de la construction est magnifiquement adoucie par la nature, où de vibrants bougainvilliers fuchsia et des palmiers s'épanouissent près de larges jarres azur.\n\nAncrée directement dans le sable, l'élévation principale s'étire paisiblement derrière un muret bas, s'ouvrant vers l'horizon avec une discrète élégance côtière.\n\nCôté cour, une arche magistrale embrasse un vaste salon d'extérieur intégré, se prolongeant vers un bassin intimiste et atypique qui se glisse sous une élégante voûte protectrice.",
    exteriorDetails:
      'Volumes blancs immaculés aux arêtes doucement arrondies, menuiseries et ferronneries bleu azur, portes cintrées et médaillons muraux sculptés, muret bas ancré dans le sable, larges jarres azur, bougainvilliers fuchsia, palmiers, salon d’extérieur sous arche magistrale et bassin glissé sous voûte.',
    interiorDetails:
      'Espaces de vie frais et lumineux rythmés par des percées cintrées et des grilles ajourées bleu azur prolongeant le salon vers la cour intérieure et le bassin voûté.',
    materials: [
      'Enduit blanc lisse à arêtes arrondies',
      'Menuiseries & ferronneries bleu azur',
      'Médaillons & jarres émaillées azur',
      'Voûtes maçonnées & enduit marin',
    ],
    spatialPrinciple:
      'Façade côtière horizontale ouverte sur le sable derrière un muret bas, articulée côté cour autour d’une arche magistrale abritant le salon d’été et le bassin voûté.',
    climateResponse:
      'Arêtes arrondies résistant aux vents salins, épaisseur protectrice des voûtes et arcades ombragées, ventilation naturelle et ombrage végétal des bougainvilliers et palmiers.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__52__aba5c2f9.png',
        alt: 'Villa HESTIA à Chaffar : volumes blancs aux arêtes doucement arrondies, portail ouvragé bleu azur, bougainvilliers fuchsia et horizon marin',
        caption: 'Silhouette côtière : volumes blancs aux arêtes doucement arrondies, ferronnerie bleu azur et bougainvilliers fuchsia.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__53__0613b330.png',
        alt: 'Élévation principale de la Villa HESTIA ancrée dans le sable derrière un muret bas, avec arche d’entrée, portes cintrées azur, cactus et jarres',
        caption: 'Ancrage dans le sable : élévation côtière derrière un muret bas, arche d’accueil, jarres azur et palmiers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__54__1d87d3d7.png',
        alt: 'Accès de la Villa HESTIA marqué par un portail ajouré en ferronnerie bleu azur, bougainvilliers en fleurs et façade blanche arrondie',
        caption: 'Seuil & ferronneries : portail ajouré bleu azur et contraste chromatique des bougainvilliers sur l’enduit immaculé.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__55__fcb25b83.png',
        alt: 'Détail architectural des façades de la Villa HESTIA montrant porte cintrée, médaillon mural bleu azur, grilles ajourées et jarre plantée',
        caption: 'Détails vernaculaires : médaillon mural bleu azur, porte cintrée et ferronneries célébrant l’héritage méditerranéen.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__56__f50c6bf2.png',
        alt: 'Vue d’angle des volumes arrondis de la Villa HESTIA avec faille verticale en ferronnerie azur, médaillon circulaire, escalier et jarres azur',
        caption: 'Jeu de volumes arrondis : faille verticale ouvragée, médaillon azur et cheminement minéral vers le jardin.',
        aspect: '16/9',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-ares',
    number: '14',
    title: 'Villa ARES',
    subtitle: 'Lignes cubiques, triptyque d’arches en double hauteur & toits-terrasses sous pergolas',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Résidence contemporaine méditerranéenne',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__57__b626222c.png',
    coverAlt:
      'Façade principale de la Villa ARES à Sfax : volumes cubiques blancs, profonde voûte d’entrée avec porte en bois massif, cyprès sculptés et appliques murales',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une demeure immaculée associant lignes cubiques, triptyque d’arches vitrées en double hauteur, toits-terrasses sous pergolas, balustrades en fer forgé noir, entrée voûtée et miroir d’eau.',
    concept:
      "Pour notre projet à Sfax, nous avons dessiné une élégante demeure immaculée où la pureté des lignes cubiques rencontre la douceur intemporelle des arcades méditerranéennes.\n\nLa façade s'articule autour d'un majestueux triptyque d'arches vitrées en double hauteur, effaçant les frontières pour inonder le cœur de la maison d'une généreuse lumière naturelle.\n\nNous avons couronné ces volumes épurés par de vastes toits-terrasses abrités sous de délicates pergolas, soulignés par le contraste graphique de fines balustrades en fer forgé noir.\n\nL'accueil se veut théâtral avec une noble porte en bois massif nichée au creux d'une profonde voûte, majestueusement encadrée par l'élan verdoyant de cyprès sculptés.\n\nDès le crépuscule, de subtiles appliques murales viennent caresser l'enduit blanc et magnifier la végétation environnante, invitant à la contemplation face au paisible miroir d'eau.",
    exteriorDetails:
      'Volumes cubiques blancs immaculés, triptyque d’arches vitrées en double hauteur, porte en bois massif sous profonde voûte d’accueil, cyprès sculptés, vastes toits-terrasses sous pergolas ajourées, fines balustrades en fer forgé noir, appliques murales crépusculaires et paisible miroir d’eau.',
    interiorDetails:
      'Cœur de maison baigné de lumière naturelle par le triptyque d’arches en double hauteur, prolongé par des galeries voûtées et des salles d’eau alliant faïence méditerranéenne, pierre minérale, menuiseries bleu azur et papier peint botanique.',
    materials: [
      'Enduit blanc lisse architectural',
      'Fer forgé noir & menuiseries cintrées',
      'Bois massif & pergolas ajourées',
      'Céramique méditerranéenne & pierre claire',
    ],
    spatialPrinciple:
      'Façade symétrique et solennelle sur rue s’ouvrant côté jardin par un triptyque d’arches vitrées en double hauteur vers le miroir d’eau et les toits-terrasses sous pergolas.',
    climateResponse:
      'Profonde voûte d’accueil abritant le seuil, pergolas ombrageant les toits-terrasses, arcades latérales tempérées et fraîcheur du bassin en miroir d’eau.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__57__b626222c.png',
        alt: 'Façade principale symétrique de la Villa ARES à Sfax : porte en bois massif sous profonde voûte, cyprès sculptés, fenêtres cintrées et reflets',
        caption: 'Accueil théâtral : porte en bois massif nichée au creux d’une profonde voûte encadrée de cyprès sculptés.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__58__a7fd894a.png',
        alt: 'Élévation arrière de la Villa ARES dévoilant le triptyque d’arches vitrées en double hauteur, les balustrades en fer forgé noir et le bassin',
        caption: 'Triptyque d’arches en double hauteur : façade arrière largement vitrée ouvrant sur le bassin et le platelage bois.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__59__43460c63.png',
        alt: 'Perspective frontale de la Villa ARES au crépuscule reflétée devant les appliques murales, les arches cintrées et la balustrade en fer forgé',
        caption: 'Jeu de lumière crépusculaire : appliques murales caressant l’enduit blanc et mettant en valeur les percées cintrées.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__60__2005e756.png',
        alt: 'Vue d’angle des volumes cubiques de la Villa ARES avec arcades latérales, pergolas en toiture-terrasse, balustrades noires et cyprès',
        caption: 'Rencontre des géométries : pureté des volumes cubiques, arcades latérales et pergolas en couronnement.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__61__5f55ecfa.png',
        alt: 'Perspective trois-quarts arrière de la Villa ARES montrant le triptyque vitré en double hauteur, les toits-terrasses sous pergolas et le miroir d’eau',
        caption: 'Belvédère sur le jardin : toits-terrasses abrités sous pergolas, fer forgé noir et miroir d’eau.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__62__344870e6.png',
        alt: 'Frise architecturale classique d’arcades et de balustrades évoquant l’héritage méditerranéen réinterprété dans la Villa ARES',
        caption: 'Référence classique : rythme des arcades et modénatures en dialogue avec l’écriture contemporaine de la villa.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__63__d12d2bab.png',
        alt: 'Salle d’eau intérieure de la Villa ARES associant niche cintrée rétroéclairée, pierre beige et meuble vasque bleu',
        caption: 'Salle d’eau minérale : niche cintrée rétroéclairée prolongeant le vocabulaire des voûtes extérieures.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__64__0bb1ac53.png',
        alt: 'Espace vasque avec carreaux décoratifs méditerranéens, miroir cintré noir et vue vers la galerie d’arcades blanches intérieures',
        caption: 'Galerie & céramique : carreaux géométriques bleus, miroir cintré et perspective sur les voûtes intérieures.',
        aspect: '3/4',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__65__bac78867.png',
        alt: 'Salle de bain botanique de la Villa ARES mêlant papier peint végétal, carreaux verts verticaux, baignoire îlot et miroir cintré',
        caption: 'Suite botanique : faïence vert sauge, fresque feuillée, baignoire sculpturale et miroir en arche.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__66__dba5670f.png',
        alt: 'Salle de bain contemporaine avec parements en pierre claire, rangements bleu azur et haute verrière cintrée noire',
        caption: 'Matérialité contrastée : pierre douce mate, menuiseries bleu azur et baie cintrée toute hauteur.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__67__3a3f45a9.png',
        alt: 'Triptyque de fenêtres cintrées noires au-dessus de la baignoire îlot sur fond de faïence vert olive dans la Villa ARES',
        caption: 'Écho architectural : triptyque de fenêtres cintrées faisant écho aux grandes arches de la façade.',
        aspect: '3/4',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__68__a9968db9.png',
        alt: 'Passage sous haute voûte blanche encadrant une niche en céramique géométrique bleue et miroir cintré dans la Villa ARES',
        caption: 'Seuil intérieur voûté : symétrie pure d’une niche en carreaux bleus abritée sous une voûte immaculée.',
        aspect: '9/16',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-hebe',
    number: '15',
    title: 'Villa HEBE',
    subtitle: 'Volumes géométriques en L, brise-soleil & salon en contrebas avec brasero',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__69__20dd2c3a.png',
    coverAlt:
      'Façade principale de la Villa HEBE à Sfax : volumes géométriques en enduit blanc et panneaux gris anthracite, brise-soleil verticaux et palmiers suspendus',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une villa contemporaine en « L » associant enduit blanc, panneaux gris anthracite, brise-soleil verticaux, palmiers suspendus, piscine miroir, salon en contrebas avec brasero et arbre sculptural.',
    concept:
      'Pour ce projet contemporain à Sfax, nous avons sculpté d\'imposants volumes géométriques où la pureté de l\'enduit blanc dialogue avec l\'élégance brute des panneaux gris anthracite.\n\nLa majestueuse façade principale, rythmée par des brise-soleil verticaux, intègre des palmiers suspendus qui insufflent une respiration végétale à la rigueur architecturale minérale.\n\nÀ l\'arrière, la demeure se déploie en "L" pour s\'ouvrir totalement sur le jardin grâce à de monumentales baies vitrées et des terrasses à garde-corps en verre transparent.\n\nL\'espace extérieur a été pensé comme un véritable lieu de convivialité, s\'articulant autour d\'une piscine miroir et d\'un chaleureux salon en contrebas doté d\'un brasero central.\n\nUn arbre sculptural, précieusement conservé au cœur du patio, vient parachever cette luxueuse oasis moderne où l\'intérieur et l\'extérieur se confondent harmonieusement.',
    exteriorDetails:
      'Volumes géométriques en enduit blanc et panneaux gris anthracite, façade principale à brise-soleil verticaux et palmiers suspendus, aile arrière en « L » à monumentales baies vitrées, terrasses à garde-corps en verre transparent, piscine miroir, salon en contrebas avec brasero central et arbre sculptural préservé.',
    interiorDetails:
      'Vastes espaces de réception décloisonnés en « L » ouvrant de plain-pied sur la terrasse, le patio arboré et la piscine miroir par des baies toute hauteur aux fines menuiseries noires.',
    materials: [
      'Enduit blanc pur',
      'Panneaux gris anthracite',
      'Brise-soleil verticaux bois & métal',
      'Verre transparent & pierre claire',
    ],
    spatialPrinciple:
      'Plan en « L » protégé côté rue par une façade monumentale à brise-soleil et palmiers suspendus, ouvrant à l’arrière sur la piscine miroir et le salon en contrebas autour du brasero.',
    climateResponse:
      'Brise-soleil verticaux filtrant l’ensoleillement en façade, profond porte-à-faux abritant les baies du rez-de-chaussée, microclimat rafraîchissant du bassin et ombre naturelle de l’arbre sculptural.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__69__20dd2c3a.png',
        alt: 'Façade principale de la Villa HEBE à Sfax : volumes blancs, panneaux gris anthracite, brise-soleil verticaux et palmiers suspendus',
        caption: 'Façade principale : dialogue entre enduit blanc, panneaux gris anthracite, brise-soleil verticaux et palmiers suspendus.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__70__0526ec13.png',
        alt: 'Vue frontale rapprochée de l’entrée de la Villa HEBE soulignant la porte en bois sous porche, les claustras verticaux et la végétation suspendue',
        caption: 'Seuil monumental : porte en bois abritée, failles lumineuses et palmiers intégrés à l’architecture minérale.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__71__6327184f.png',
        alt: 'Élévation latérale de la Villa HEBE révélant les terrasses à garde-corps en verre, les brise-soleil verticaux et le jardin paysager',
        caption: 'Élévation latérale : continuité des terrasses en verre transparent, brise-soleil et jeux d’ombres portées.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__72__83a0099c.png',
        alt: 'Salon extérieur en contrebas avec brasero central, marches illuminées, piscine miroir et arbre sculptural dans le patio de la Villa HEBE',
        caption: 'Convivialité extérieure : salon en contrebas autour du brasero central face à la piscine miroir et à l’arbre conservé.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__73__403cce61.png',
        alt: 'Vue d’ensemble côté jardin de la Villa HEBE en « L » avec monumentales baies vitrées, terrasses vitrées, piscine miroir et brasero',
        caption: 'Déploiement en « L » : transparence totale vers le jardin, la piscine miroir et l’oasis patio.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-persephone',
    number: '16',
    title: 'Villa PERSEPHONE',
    subtitle: 'Symétrie néoclassique, fronton cintré & patio au bassin émeraude',
    category: 'Propriété résidentielle',
    location: 'Tunis, Tunisie',
    yearLabel: 'Résidence néoclassique',
    surfaceLabel: 'Tunis · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__74__5aee2890.png',
    coverAlt:
      'Façade principale symétrique de la Villa PERSEPHONE à Tunis : porche monumental à colonnes, fronton cintré, menuiseries sombres, ferronnerie et topiaires en spirale',
    layoutHint: 'panoramic',
    shortDescription:
      'À Tunis, une villa néoclassique à symétrie parfaite associant porche à colonnes, fronton cintré, balustrades en fer forgé, topiaires en spirale et patio central au bassin émeraude.',
    concept:
      'Pour ce prestigieux projet à Tunis, nous avons conçu une majestueuse villa d\'inspiration néoclassique, caractérisée par une symétrie parfaite et un imposant porche à colonnes.\n\nL\'élégance intemporelle des façades d\'un blanc immaculé est rehaussée par le contraste graphique des menuiseries sombres et des délicates balustrades en fer forgé.\n\nL\'entrée monumentale, surmontée d\'un élégant fronton cintré, s\'ouvre sur un parvis minutieusement paysagé où s\'élèvent de gracieux topiaires en spirale.\n\nAu cœur de cet écrin, nous avons aménagé un patio spectaculaire abritant un bassin émeraude où trône une majestueuse statue antique, encadrée de nobles arcades.\n\nCette réalisation harmonise avec subtilité la grandeur de l\'héritage classique et la transparence des vastes baies vitrées contemporaines pour un raffinement absolu.',
    exteriorDetails:
      'Façades symétriques d’un blanc immaculé, porche monumental à colonnes corinthiennes et fronton cintré, menuiseries sombres toute hauteur, balustrades et portail en fer forgé ouvragé, parvis paysagé ponctué de topiaires en spirale.',
    interiorDetails:
      'Vastes volumes baignés de lumière par de hautes baies contemporaines ouvrant sur un patio intérieur solennel rythmé d’arcades sculptées, d’un bassin émeraude à statue antique et de plafonds à caissons ornementés.',
    materials: [
      'Pierre claire & stuc blanc immaculé',
      'Fer forgé ouvragé noir',
      'Menuiseries sombres & vitrages clairs',
      'Moulures & caissons sculptés',
    ],
    spatialPrinciple:
      'Composition axiale héritée de l’ordonnancement classique : parvis d’honneur et porche à colonnes guidant le regard jusqu’au patio intérieur centré sur le bassin émeraude et son arcade sculptée.',
    climateResponse:
      'Porche profond et terrasses périphériques filtrant l’ensoleillement des baies, inertie des façades minérales claires et fraîcheur microclimatique du patio d’eau central.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__74__5aee2890.png',
        alt: 'Façade principale de la Villa PERSEPHONE à Tunis : symétrie néoclassique, porche à colonnes, fronton cintré et parvis aux topiaires en spirale',
        caption: 'Façade principale : ordonnancement symétrique, porche à colonnes, fronton cintré et topiaires sculptées.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__75__4f024f52.png',
        alt: 'Vue d’ensemble en plongée de la Villa PERSEPHONE dévoilant le parvis géométrique paysagé, les balcons en fer forgé et l’élévation immaculée',
        caption: 'Parvis géométrique : lecture complète de la symétrie axiale, des balcons ouvragés et des jardins d’accueil.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__76__b942235d.png',
        alt: 'Patio central de la Villa PERSEPHONE abritant un bassin émeraude, une statue antique et des arcades classiques face aux baies vitrées',
        caption: 'Patio d’eau : bassin émeraude, statue antique et triples arcades en dialogue avec les baies contemporaines.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__77__782610ba.png',
        alt: 'Perspective d’accès depuis la rue mettant en scène le portail en fer forgé, le porche couvert et l’entrée monumentale de la Villa PERSEPHONE',
        caption: 'Séquence d’entrée : portail et clôtures en fer forgé soulignant le contraste avec les façades blanches.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__78__969fef58.png',
        alt: 'Vue latérale des terrasses et balcons en fer forgé de la Villa PERSEPHONE ouvrant sur de larges baies vitrées à menuiseries sombres',
        caption: 'Élévation latérale : jeu de terrasses superposées, corniches moulurées et ferronnerie fine.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__79__cc13a394.png',
        alt: 'Détail architectural de plafond à caissons ornementés de rosaces florales sculptées de la Villa PERSEPHONE',
        caption: 'Modénature classique : détail des caissons sculptés et rosaces florales couronnant les passages d’honneur.',
        aspect: '16/9',
      },
    ],
    planVariant: 'courtyard',
  },
  {
    id: 'villa-aphrodite',
    number: '18',
    title: 'Villa APHRODITE',
    subtitle: 'Volumes immaculés, volets bleu azur & balconnets aux bougainvilliers',
    category: 'Propriété résidentielle',
    location: 'Chaffar, Tunisie',
    yearLabel: 'Résidence côtière',
    surfaceLabel: 'Chaffar · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__85__89934660.png',
    coverAlt:
      'Façade sculpturale de la Villa APHRODITE à Chaffar : volumes blancs à arcades, volets et portail bleu azur, balconnets arrondis et bougainvilliers fuchsia',
    layoutHint: 'landscape',
    shortDescription:
      'À Chaffar, une demeure côtière d’un blanc immaculé rythmée d’arcades, volets et porte cintrée bleu azur, balconnets arrondis fleuris de bougainvilliers et ferronnerie ouvragée.',
    concept:
      'Pour notre projet de villa à Chaffar, nous avons imaginé une ode à la douceur méditerranéenne en sculptant des volumes d\'un blanc immaculé rythmés par d\'élégantes arcades.\n\nL\'épure des façades est subtilement contrastée par des volets et une majestueuse porte cintrée d\'un bleu azur apaisant, ancrant la demeure dans son héritage côtier.\n\nNous avons dessiné de gracieux balconnets arrondis en saillie, d\'où s\'échappent de vibrants bougainvilliers fuchsia qui viennent réchauffer la blancheur minérale.\n\nDe délicats garde-corps en fer forgé finement ouvragés couronnent l\'étage, soulignant le mariage réussi entre l\'authenticité artisanale et la modernité des lignes.\n\nL\'ensemble baigné de lumière se dresse fièrement sur une vaste cour claire, offrant une vision intemporelle et poétique de l\'art de vivre en bord de mer.',
    exteriorDetails:
      'Volumes blancs sculptés et couronnements cintrés, arcades ouvertes sur le ciel, volets persiennés, porte et portail bleu azur, balconnets cylindriques en saillie plantés de bougainvilliers fuchsia, garde-corps en fer forgé ouvragé à l’étage et vaste cour dallée claire.',
    interiorDetails:
      'Espaces lumineux cadencés par de hautes baies vitrées noires dissimulées derrière les volets persiennés bleu azur et un escalier minéral baigné de lumière naturelle donnant sur la cour côtière.',
    materials: [
      'Enduit minéral blanc immaculé',
      'Bois peint bleu azur',
      'Fer forgé artisanal noir',
      'Dallage clair de cour côtière',
    ],
    spatialPrinciple:
      'Dialogue poétique entre façade publique sculptée de balconnets cylindriques et façade intérieure ouvrant généreusement par la porte cintrée bleu azur et les galeries à balustrade ouvragée.',
    climateResponse:
      'Inertie des murs blanchis à la chaux, volets persiennés bleu azur tempérant l’ensoleillement marin, loggias et balconnets végétalisés de bougainvilliers.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__85__89934660.png',
        alt: 'Façade principale de la Villa APHRODITE à Chaffar : volumes blancs, balconnets arrondis aux bougainvilliers fuchsia, volets et portail cintré bleu azur',
        caption: 'Façade sur rue : blancheur sculpturale, balconnets en saillie, bougainvilliers et portail bleu azur.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__86__40fc219b.png',
        alt: 'Vue d’ensemble cadrée sur les volumes couronnés d’arcades, la tourelle à volets bleu azur et la porte cintrée du jardin de la Villa APHRODITE',
        caption: 'Composition volumétrique : dialogue des courbes méditerranéennes, des volets persiennés et des touches florales.',
        aspect: '1/1',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__87__8f286b69.png',
        alt: 'Façade sur cour claire de la Villa APHRODITE mettant en scène la porte cintrée bleu azur, les volets assortis, le balconnet en saillie et le garde-corps en fer forgé',
        caption: 'Façade sur cour : porte cintrée bleu azur, garde-corps en fer forgé ouvragé et jarres blanches côtières.',
        aspect: '1/1',
      },
    ],
    planVariant: 'coastal',
  },
  {
    id: 'villa-rhea',
    number: '19',
    title: 'Villa RHEA',
    subtitle: 'Volumétrie cubique blanche, arche d’entrée & moucharabiehs sombres',
    category: 'Propriété résidentielle',
    location: 'Tunis, Tunisie',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Tunis · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__92__3006671e.png',
    coverAlt:
      'Façade principale de la Villa RHEA à Tunis : volumes cubiques en enduit blanc traditionnel texturé, arche d’entrée majestueuse, moucharabiehs sombres et palmier élancé',
    layoutHint: 'landscape',
    shortDescription:
      'À Tunis, une villa contemporaine à volumétrie cubique texturée de blanc, marquée par une arche d’entrée majestueuse, de hautes failles à moucharabiehs sombres, un palmier élancé et des intérieurs voûtés.',
    concept:
      'Pour notre projet à Tunis, nous avons imaginé une volumétrie cubique épurée, magnifiée par la texture vibrante d\'un enduit blanc traditionnel rappelant l\'héritage méditerranéen.\n\nL\'entrée se dévoile à travers une arche majestueuse, invitant à redécouvrir l\'authenticité de l\'architecture locale dans un écrin résolument contemporain.\n\nNous avons habillé de hautes failles verticales par de délicats moucharabiehs sombres, créant un jeu subtil d\'ombres portées tout en préservant l\'intimité des espaces intérieurs.\n\nL\'intégration organique d\'un majestueux palmier, s\'élançant le long de la façade principale, souligne notre volonté poétique de fusionner le bâti minéral et le végétal.\n\nCette réalisation incarne ainsi notre philosophie : concevoir un havre de paix moderne qui dialogue respectueusement avec l\'âme vernaculaire et la lumière de la Tunisie.',
    exteriorDetails:
      'Volumétrie cubique épurée revêtue d’un enduit blanc traditionnel texturé, porche d’entrée cintré encadré de lanternes, hautes failles verticales habillées de moucharabiehs sombres en ferronnerie fine, garde-corps ajourés de terrasse et palmier intégré en façade.',
    interiorDetails:
      'Perspective intérieure orchestrée par une succession d’arches en pierre claire, plafonds voûtés, cheminée monumentale en pierre, sols à motifs géométriques noir et blanc, et salle d’eau en tadelakt minéral avec porte cintrée en chêne et douche en pierre sculptée.',
    materials: [
      'Enduit blanc traditionnel texturé',
      'Moucharabiehs en métal sombre',
      'Pierre claire & marbre géométrique',
      'Chêne naturel & enduit minéral',
    ],
    spatialPrinciple:
      'Composition séquentielle du seuil : depuis l’arche d’entrée sculptée dans la masse blanche jusqu’aux galeries intérieures voûtées alignées dans l’axe de la cheminée et des pièces d’eau.',
    climateResponse:
      'Failles verticales protégées par des moucharabiehs filtrant la chaleur et les regards, enduit traditionnel clair réfléchissant le soleil estival et ombrage végétal du palmier.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__92__3006671e.png',
        alt: 'Façade principale de la Villa RHEA à Tunis : volumes cubiques blancs texturés, arche d’entrée, moucharabiehs verticaux sombres et palmier élancé',
        caption: 'Façade sur rue : dialogue entre enduit blanc traditionnel, arche d’entrée, moucharabiehs sombres et palmier.',
        aspect: '4/3',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__93__e4d636b1.png',
        alt: 'Salle d’eau minérale de la Villa RHEA associant enduit texturé gris clair, porte cintrée en bois, miroir arqué noir et douche à motifs sculptés',
        caption: 'Pièce d’eau minérale : porte cintrée en bois, miroir arqué noir et douche parée de motifs géométriques.',
        aspect: '1/1',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__94__e3afe7cf.png',
        alt: 'Grand salon de la Villa RHEA cadré sous une arche en pierre ouvrant sur la cheminée, les rideaux fluides et le tapis de marbre géométrique',
        caption: 'Grand salon : perspective axiale sous arche de pierre vers la cheminée sculptée et le sol bicolore.',
        aspect: '3/4',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__95__e35b0df9.png',
        alt: 'Double enfilade d’arches en pierre claire et plafond voûté guidant le regard sur le tapis géométrique noir et blanc vers le foyer de la Villa RHEA',
        caption: 'Enfilade d’arches : rythme des voûtes, sol graphique en chevron et profondeur lumineuse jusqu’au foyer.',
        aspect: '3/4',
      },
    ],
    planVariant: 'threshold',
  },
  {
    id: 'villa-jason',
    number: '20',
    title: 'Villa JASON',
    subtitle: 'Villa de plain-pied, claustras géométriques & jardins interstitiels',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Villa de plain-pied',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__96__1ca1fcee.png',
    coverAlt:
      'Façade principale de la Villa JASON à Sfax : villa de plain-pied aux lignes orthogonales blanches, parements texturés, claustras géométriques obliques et palmiers',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une villa de plain-pied contemporaine unissant larges toitures blanches, parements texturés, claustras à motifs obliques enlaçant des palmiers et jeux d’ombres portées.',
    concept:
      'Pour ce projet de villa de plain-pied à Sfax, nous avons conçu une architecture résolument contemporaine, marquée par des lignes orthogonales épurées et de larges toitures protectrices.\n\nL\'élévation repose sur un équilibre subtil entre la blancheur immaculée des volumes supérieurs et l\'élégance brute des parements muraux texturés.\n\nNous avons magistralement rythmé la façade par d\'imposants claustras aux motifs géométriques obliques, réinterprétant le moucharabieh traditionnel pour filtrer la lumière du sud.\n\nCes structures ajourées enlacent avec poésie de majestueux palmiers, créant des jardins interstitiels qui insufflent une respiration végétale au cœur même de la minéralité du bâti.\n\nNotre philosophie fut d\'ériger une luxueuse oasis moderne, où le jeu des ombres projetées et le paysagisme minimaliste sculptent sereinement l\'espace au fil de la journée.',
    exteriorDetails:
      'Villa de plain-pied aux lignes orthogonales et larges bandeaux de toiture blancs, parements muraux en pierre claire texturée, grands claustras métalliques aux motifs obliques enlaçant des palmiers en jardins interstitiels, porte de garage en bois sombre, allée de pas minéraux et arbustes taillés.',
    interiorDetails:
      'Espaces de vie distribués de plain-pied derrière les jardins interstitiels et les claustras filtrants, préservant fraîcheur et intimité tout en profitant d’une lumière naturelle sculptée.',
    materials: [
      'Enduit blanc lisse',
      'Pierre claire texturée',
      'Claustras métalliques bronze',
      'Bois sombre & dalles minérales',
    ],
    spatialPrinciple:
      'Architecture horizontale de plain-pied protégée par de grands porte-à-faux blancs et une double peau de claustras obliques abritant des patios plantés de palmiers.',
    climateResponse:
      'Larges débords de toiture ombrageant les murs et l’entrée, moucharabiehs contemporains filtrant le soleil du sud par des ombres portées graphiques et microclimat des jardins interstitiels.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__96__1ca1fcee.png',
        alt: 'Façade principale de la Villa JASON à Sfax : claustras obliques ajourés devant des palmiers, ombres géométriques projetées sur la pierre claire et bandeau blanc',
        caption: 'Façade filtrante : ombres graphiques des claustras obliques sur la pierre texturée et jardins de palmiers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__97__cbab9d66.png',
        alt: 'Plan rapproché sur les claustras géométriques, les palmiers suspendus au-dessus du patio et le parement texturé de la Villa JASON',
        caption: 'Détail des claustras : réinterprétation contemporaine du moucharabieh enlaçant les palmiers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__98__6d06ef96.png',
        alt: 'Perspective d’angle sur l’entrée lumineuse, le porte-à-faux blanc, l’olivier taillé en nuage et les doubles claustras de la Villa JASON',
        caption: 'Angle d’approche : seuil monumental protégé par de larges toitures et un paysagisme épuré.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__99__a986bde5.png',
        alt: 'Vue aérienne d’ensemble de la Villa JASON montrant l’organisation de plain-pied, les jardins interstitiels, les pas minéraux et le garage en bois',
        caption: 'Vue d’ensemble : implantation horizontale de plain-pied, allée minérale rythmée et patios arborés.',
        aspect: '16/9',
      },
    ],
    planVariant: 'pavilion',
  },
  {
    id: 'villa-achille',
    number: '22',
    title: 'Villa ACHILLE',
    subtitle: 'Rubans blancs aux courbes fluides, pierre claire & piscine miroir',
    category: 'Propriété résidentielle',
    location: 'Sfax, Tunisie',
    yearLabel: 'Résidence contemporaine',
    surfaceLabel: 'Sfax · Propriété résidentielle',
    coverImage: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204157.041_c5ec594d.png',
    coverAlt:
      'Façade crépusculaire de la Villa ACHILLE à Sfax : rubans blancs courbes éclairés par LED, pierre claire texturée, monumentales baies vitrées en double hauteur, pool house et piscine miroir',
    layoutHint: 'panoramic',
    shortDescription:
      'À Sfax, une villa contemporaine où des rubans blancs aux courbes adoucies enlacent des volumes en pierre claire texturée, ouverts par de hautes baies vitrées sur un pool house, une pergola et une piscine miroir.',
    concept:
      'Pour ce projet de villa à Sfax, nous avons imaginé une architecture contemporaine fluide où de majestueux rubans blancs aux courbes adoucies enlacent des volumes orthogonaux.\n\nL\'élévation repose sur un dialogue harmonieux entre la pureté de ces bandeaux immaculés et l\'élégance intemporelle d\'un parement en pierre claire texturée.\n\nDe monumentales baies vitrées en double hauteur, soulignées par de fines menuiseries noires, effacent les frontières et inondent le cœur de la demeure d\'une lumière traversante.\n\nDès le crépuscule, des rubans LED intégrés aux corniches et des appliques chaleureuses viennent sculpter les façades, transformant la résidence en un écrin lumineux.\n\nNotre philosophie s\'achève dans l\'aménagement extérieur, où un pool house élégant, une pergola ombragée et une végétation méditerranéenne s\'articulent autour d\'une vaste piscine miroir.',
    exteriorDetails:
      'Rubans blancs aux courbes adoucies soulignés d’un éclairage LED en sous-face, parements en pierre claire texturée, garde-corps en verre fumé de terrasse, monumentale porte pivotante en bois toute hauteur, pool house à bar extérieur, pergola noire ombragée, lavandes, oliviers et piscine miroir.',
    interiorDetails:
      'Séjours et hall d’escalier baignés de lumière traversante grâce aux baies vitrées en double hauteur aux fines menuiseries noires ouvrant de plain-pied sur la terrasse minérale et le bassin.',
    materials: [
      'Bandeaux blancs courbes & LED',
      'Pierre claire texturée',
      'Vitrages double hauteur & acier noir',
      'Bois naturel & verre fumé',
    ],
    spatialPrinciple:
      'Dialogue dynamique entre deux niveaux enveloppés de rubans blancs fluides et ancrés côté rue par un seuil monumental en bois et pierre, largement ouverts à l’arrière sur la piscine miroir.',
    climateResponse:
      'Profonds porte-à-faux courbes protégeant les façades vitrées du soleil zénithal, pergola bioclimatique d’extérieur, plantations méditerranéennes sobres en eau et fraîcheur du plan d’eau.',
    gallery: [
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204157.041_c5ec594d.png',
        alt: 'Vue d’ensemble au crépuscule de la Villa ACHILLE depuis la piscine miroir dévoilant les bandeaux blancs courbes, les baies en double hauteur, le pool house et la pergola',
        caption: 'Façade sur bassin au crépuscule : dialogue entre courbes blanches lumineuses, pierre claire et piscine miroir.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204209.325_c9d71055.png',
        alt: 'Plan rapproché en soirée sur le ruban LED intégré sous la corniche blanche courbe, les baies double hauteur et les appliques murales de la Villa ACHILLE',
        caption: 'Éclairage architectural : ruban LED en sous-face et appliques sculptant la texture minérale des piliers.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204225.905_6b966d7b.png',
        alt: 'Élévation frontale côté jardin de la Villa ACHILLE unissant le pool house lumineux, les parterres de lavande et la pergola ombragée face à la piscine miroir',
        caption: 'Art de vivre extérieur : alignement du pool house, du jardin méditerranéen et de la pergola au bord de l’eau.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204229.286_5d3d2c45.png',
        alt: 'Perspective diurne d’angle mettant en valeur la porte monumentale en bois, le palmier adossé au trumeau en pierre et le balcon à garde-corps en verre de la Villa ACHILLE',
        caption: 'Séquence d’entrée diurne : porte pivotante en bois, parements en pierre claire et balcons vitrés.',
        aspect: '16/9',
      },
      {
        src: '/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204235.545_a98adca1.png',
        alt: 'Vue aérienne au crépuscule de la Villa ACHILLE révélant la continuité des rubans blancs, le cheminement en pas japonais, la pergola et la piscine miroir',
        caption: 'Vue d’ensemble aérienne : articulation harmonieuse entre la demeure, les cheminements paysagers et l’espace piscine.',
        aspect: '16/9',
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
