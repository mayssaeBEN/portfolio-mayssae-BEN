import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJsonwebtokens,
  SiZod,
  SiVite,
  SiLaravel,
  SiMysql,
  SiJavascript,
  SiAxios,
  SiTypescript,
  SiPrisma,
  SiDocker,
  SiVitest,
  SiNextdotjs,
  SiTailwindcss,
  SiClaude,
} from "react-icons/si";
import { KeyRound } from "lucide-react";
import type { IconComponent } from "./skills";

export interface ProjectTech {
  name: string;
  icon?: IconComponent;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: ProjectTech[];
  tags: string[];
  links: { repo?: string; demo?: string };
  visitorAccess?: { email: string; password: string };
  demoNote?: string;
  accent: string;
  gradient: [string, string];
}

export const projectFilters = [
  "Tous",
  "React",
  "Node.js",
  "Laravel",
  "TypeScript",
] as const;

export const projects: Project[] = [
  {
    id: "mathscles",
    title: "Maths Clés",
    subtitle: "Plateforme éducative avec IA · projet personnel",
    description:
      "Plateforme d'apprentissage des mathématiques née de mon expérience d'enseignante : l'élève choisit son niveau, un diagnostic repère ses difficultés, puis des cours adaptés et des QCM adaptatifs le font progresser à son rythme, sans pression ni jugement. Chaque erreur le ramène au bon passage du cours, et un coach IA peut lui expliquer autrement.",
    highlights: [
      "Diagnostic adaptatif et parcours personnalisé par notion",
      "12 notions, QCM générés à l'infini sur 3 niveaux de difficulté",
      "Erreurs typiques reconnues et retour automatique au cours",
      "Coach IA intégré via l'API Claude, sécurisé côté serveur",
      "Responsive, mode nuit, progression enregistrée sans compte",
      "96 tests automatisés avec Vitest",
    ],
    tech: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "API Claude", icon: SiClaude },
      { name: "Zod", icon: SiZod },
      { name: "Vitest", icon: SiVitest },
    ],
    tags: ["React", "TypeScript"],
    links: {
      repo: "https://github.com/mayssaeBEN/maths-cles",
      demo: "https://maths-cles.vercel.app",
    },
    demoNote: "Accès libre et sans compte : la démo s'ouvre directement.",
    accent: "#34D399",
    gradient: ["#34D399", "#A78BFA"],
  },
  {
    id: "corelab",
    title: "CoreLab",
    subtitle: "Plateforme LMS collaborative",
    description:
      "Plateforme d'apprentissage en ligne (LMS) sécurisée avec création de compte étudiant, accès aux cours et aux quiz, gestion des rôles, import CSV et notifications, avec une suite de tests automatisés pour garantir la robustesse de l'application.",
    highlights: [
      "Création de compte étudiant avec accès immédiat aux cours",
      "Gestion de cours, quiz et rôles utilisateurs",
      "Authentification sécurisée (JWT + bcrypt)",
      "Import CSV & notifications en temps réel",
      "Validation des données avec Zod",
      "Suite de tests automatisés",
    ],
    tech: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "bcrypt", icon: KeyRound },
      { name: "Zod", icon: SiZod },
      { name: "Vite", icon: SiVite },
    ],
    tags: ["React", "Node.js"],
    links: {
      repo: "https://github.com/mayssaeBEN/corelab",
      demo: "https://client-mocha-omega.vercel.app",
    },
    visitorAccess: {
      email: "etudiant@basketball.fr",
      password: "basket123",
    },
    accent: "#A78BFA",
    gradient: ["#A78BFA", "#F472B6"],
  },
  {
    id: "connectin",
    title: "Connect'In",
    subtitle: "Réseau social d'entreprise",
    description:
      "Plateforme collaborative interne avec authentification sécurisée, gestion des publications et communication d'équipe — une API REST Laravel consommée par une interface React dynamique.",
    highlights: [
      "API REST sécurisée développée avec Laravel",
      "Authentification & gestion des rôles",
      "Fil d'actualité et publications internes",
      "Consommation de l'API via Axios",
      "Communication interne entre collaborateurs",
    ],
    tech: [
      { name: "Laravel", icon: SiLaravel },
      { name: "React", icon: SiReact },
      { name: "MySQL", icon: SiMysql },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Axios", icon: SiAxios },
    ],
    tags: ["Laravel", "React"],
    links: {
      repo: "https://github.com/mayssaeBEN/connect_in-15",
      demo: "https://connectin-zt0w.onrender.com/feed/",
    },
    visitorAccess: {
      email: "teddy@test.com",
      password: "password",
    },
    demoNote:
      "Hébergement gratuit : le premier chargement de la démo peut prendre jusqu'à une minute.",
    accent: "#F472B6",
    gradient: ["#F472B6", "#38BDF8"],
  },
  {
    id: "jobaggregator",
    title: "Job Aggregator",
    subtitle: "Agrégateur d'offres d'emploi · projet d'équipe",
    description:
      "Plateforme qui rassemble des offres d'emploi venant de plusieurs sources, avec recherche, filtres, favoris, candidatures et recommandations personnalisées. Projet mené en équipe de cinq : je travaillais sur le pôle données — collecte des offres, normalisation, qualité, recherche et recommandations.",
    highlights: [
      "Intégration de l'API WeLoveDevs + Remotive et Arbeitnow",
      "Normalisation et dédoublonnage des offres multi-sources",
      "Recherche, filtres et classement par pertinence",
      "Recommandations personnalisées avec solution de repli",
      "Tableau de bord des tendances du marché",
      "API Express testée avec Vitest, lancée avec Docker",
    ],
    tech: [
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "MySQL", icon: SiMysql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Docker", icon: SiDocker },
      { name: "Vitest", icon: SiVitest },
    ],
    tags: ["React", "Node.js", "TypeScript"],
    links: {
      repo: "https://github.com/mayssaeBEN/job_aggregator",
      demo: "https://job-aggregator-cf1z.onrender.com",
    },
    visitorAccess: {
      email: "visiteur@example.com",
      password: "Visiteur-Demo-2026!",
    },
    demoNote:
      "Hébergement gratuit : le premier chargement de la démo peut prendre jusqu'à une minute.",
    accent: "#38BDF8",
    gradient: ["#38BDF8", "#A78BFA"],
  },
];
