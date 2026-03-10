/**
 * Contenu français officiel Marisika PolyLabs — source: docs/MARISIKA_Polylabs_description.pdf
 */

export const hero = {
  headline: "Un lieu où la curiosité devient innovation.",
  subheadline:
    "Découvrez les sciences, la technologie, la robotique et la programmation à travers des expériences pratiques et des projets concrets.",
  ctaPrimary: "Explorer les programmes",
  ctaSecondary: "Réserver une visite",
} as const;


export const about = {
  title: "Qu'est-ce que Marisika PolyLabs ?",
  intro:
    "Marisika PolyLabs est le premier polylaboratoire éducatif, scientifique et technologique de Madagascar. Destiné aux enfants, adolescents, étudiants et jeunes adultes (6 à 35 ans), il combine 4 domaines majeurs : biologie/chimie, robotique/mécanique, informatique/coding et fabrication/makerspace.",
  usp: "Un espace où les jeunes Malgaches peuvent expérimenter, inventer et se former aux sciences et technologies du futur.",
  features: [
    "Apprentissage par la pratique (learning by doing)",
    "Créativité et expérimentation",
    "Environnement sécurisé et moderne",
    "Développement des compétences du futur",
  ],
} as const;

export const problemMission = {
  problem: {
    title: "Le défi",
    text: "À Madagascar, l'accès aux laboratoires modernes et aux infrastructures STEM reste très limité, surtout pour les jeunes. Les écoles et universités manquent souvent d'équipements, de matériel et d'espaces d'expérimentation.",
  },
  mission: {
    title: "Notre mission",
    points: [
      "Rendre la science accessible et sécurisée",
      "Inspirer les innovateurs de demain",
      "Réduire les inégalités d'accès à l'éducation",
      "Développer les compétences STEM",
    ],
  },
} as const;

export const labs = [
  {
    id: "bio-chimie",
    title: "Biologie & Chimie",
    description:
      "Observation au microscope, extraction d'ADN, réactions chimiques sécurisées, cultures de bactéries non pathogènes, analyse d'eau.",
    ages: "6–25 ans",
    activities: [
      "Mini-Biologiste",
      "Les Secrets de la Chimie",
      "Découvre ton ADN",
      "Kit d'analyse d'eau",
    ],
  },
  {
    id: "robotique",
    title: "Technologie & Robotique",
    description:
      "Construction de robots, programmation Lego/Arduino/Raspberry Pi, mécanique simple (engrenages, moteurs), projets d'ingénierie.",
    ages: "Enfants et jeunes",
    activities: [
      "Robot Junior",
      "Maker Robotique",
      "Ingénieur Mécano",
    ],
  },
  {
    id: "coding-ai",
    title: "Informatique, IA & Coding",
    description:
      "Initiation à la programmation (Scratch, Python), création de mini-jeux, cybersécurité débutant, initiation à l'intelligence artificielle.",
    ages: "Enfants et jeunes",
    activities: [
      "Coding Kids",
      "Python Student",
      "Créateur de Jeux Vidéo",
      "IA pour Débutants",
    ],
  },
  {
    id: "makerspace",
    title: "Fabrication & Makerspace",
    description:
      "Impression 3D, découpe et montage mécanique, électronique simple, observation de minéraux, création d'objets scientifiques.",
    ages: "Tous âges",
    activities: [
      "Imprime ton Objet",
      "Découverte des Minéraux",
      "Fabrique ton Mini-Robot",
    ],
  },
] as const;

export const services = [
  {
    id: "ateliers",
    title: "Ateliers hebdomadaires",
    description: "Séances de 1h30 par disciplines, groupes de 10 à 15 personnes.",
    ageGroups: ["6-12", "13-17", "18-25", "26-35"] as const,
    price: "30 000 – 80 000 Ar / séance",
  },
  {
    id: "formations",
    title: "Formations STEM",
    description: "Modules de 4 à 12 semaines : robotique avancée, coding, fabrication numérique, IA.",
    ageGroups: ["13-17", "18-25", "26-35"] as const,
    price: "150 000 – 300 000 Ar / module",
  },
  {
    id: "stages",
    title: "Stages vacances",
    description: "3 à 5 jours, thèmes variés : Science Pack, Robot Maker, Lab Explorer, Coding Bootcamp.",
    ageGroups: ["6-12", "13-17"] as const,
    price: "120 000 – 250 000 Ar / semaine",
  },
  {
    id: "makerspace",
    title: "Accès Makerspace",
    description: "Espace d'expérimentation libre : imprimantes 3D, microscopes, robots, projets personnels.",
    ageGroups: ["13-17", "18-25", "26-35"] as const,
    price: "5 000 – 15 000 Ar / heure",
  },
  {
    id: "ecoles",
    title: "Partenariats écoles",
    description: "Ateliers externalisés, journées d'expérimentation, programmes scolaires, formations enseignants.",
    ageGroups: ["6-12", "13-17", "18-25"] as const,
    price: "Sur devis",
  },
  {
    id: "impression3d",
    title: "Impression 3D & services",
    description: "Fabrication, découpe robotique, aide aux projets d'études, analyse scientifique.",
    ageGroups: ["18-25", "26-35"] as const,
    price: "Sur devis",
  },
] as const;

export const ageFilterOptions = [
  { value: "all", label: "Tous les âges" },
  { value: "6-12", label: "6–12 ans" },
  { value: "13-17", label: "13–17 ans" },
  { value: "18-25", label: "18–25 ans" },
  { value: "26-35", label: "26 ans et plus" },
] as const;

export const philosophy = {
  title: "Notre philosophie d'apprentissage",
  principles: [
    {
      step: 1,
      title: "Apprendre par la manipulation",
      text: "Chaque séance repose sur une expérience concrète : créer un robot, analyser une cellule, faire une réaction chimique sécurisée, programmer un mini-jeu.",
    },
    {
      step: 2,
      title: "Orientation projet",
      text: "Les jeunes choisissent et développent leurs propres projets : mini-laboratoire, robot, prototype, analyse scientifique.",
    },
    {
      step: 3,
      title: "Approche progressive",
      text: "Niveaux adaptés à chaque âge : découverte (6–9 ans), intermédiaire (10–14 ans), avancé (15–22 ans), spécialisation (jusqu'à 35 ans).",
    },
    {
      step: 4,
      title: "Culture de la créativité",
      text: "Les participants sont encouragés à chercher, imaginer, inventer et résoudre des problèmes.",
    },
  ],
} as const;

export const audiences = [
  { id: "enfants", label: "Enfants", ages: "6–12 ans", desc: "Ateliers découverte, robotique débutante, programmation visuelle" },
  { id: "ados", label: "Adolescents", ages: "13–17 ans", desc: "Robotique avancée, coding, cybersécurité, préparation aux études scientifiques" },
  { id: "etudiants", label: "Étudiants", ages: "18–25 ans", desc: "Projets académiques, accès laboratoires, formations spécialisées" },
  { id: "jeunes-adultes", label: "Jeunes adultes", ages: "26 ans et plus", desc: "Reconversion, projets entrepreneuriaux, formation continue STEM" },
  { id: "ecoles", label: "Écoles", desc: "Partenariats, ateliers groupés, prestations externes" },
  { id: "parents", label: "Parents", desc: "Activités éducatives pour leurs enfants" },
] as const;

export const whyUs = [
  "Premier du genre à Madagascar",
  "Approche multidisciplinaire unique",
  "Équipement moderne et professionnel",
  "Environnement sécurisé",
  "Instructeurs qualifiés",
  "Projets réels et innovation",
] as const;

export const testimonials = [
  {
    quote: "Un lieu exceptionnel pour développer la curiosité scientifique de mon enfant. Il revient toujours enthousiaste !",
    name: "Marie R.",
    role: "Parent",
  },
  {
    quote: "J'ai enfin pu toucher à de vrais équipements et réaliser mon premier projet de robotique. Une expérience inoubliable.",
    name: "Tojo R.",
    role: "Étudiant",
  },
  {
    quote: "Marisika PolyLabs complète parfaitement notre programme scolaire. Nos élèves adorent les ateliers scientifiques.",
    name: "École privée d'Antananarivo",
    role: "Partenaire",
  },
] as const;

export const impact = {
  title: "Notre vision à 3–5 ans",
  goals: [
    "Former plus de 1 500 jeunes par an",
    "Créer 20+ partenariats avec des écoles privées",
    "Ouvrir 2 nouvelles salles (géologie, fablab avancé)",
    "Devenir un centre STEM de référence dans l'Océan Indien",
    "Expansion nationale (Fianarantsoa, Toamasina ou Mahajanga)",
  ],
} as const;

export const cta = {
  title: "Rejoignez la prochaine génération d'innovateurs.",
  subtitle: "Inscrivez-vous, devenez partenaire ou contactez-nous.",
  register: "S'inscrire",
  partner: "Devenir partenaire",
  contact: "Nous contacter",
} as const;

export const footer = {
  description:
    "Premier polylaboratoire éducatif, scientifique et technologique de Madagascar. Sciences, technologie et fabrication pour les enfants et les jeunes Malagasy.",
  nav: [
    { label: "Accueil", href: "/" },
    { label: "Programmes", href: "/programs" },
    { label: "Services", href: "/services" },
    { label: "À propos", href: "/about" },
    { label: "Témoignages", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  location: "Antananarivo, Madagascar",
  newsletter: "Restez informé",
  newsletterPlaceholder: "Votre email",
  newsletterButton: "S'inscrire",
} as const;
