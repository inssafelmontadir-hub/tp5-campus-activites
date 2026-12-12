export type Activite = {
  id: string;
  titre: string;
  categorie: 'atelier' | 'conference' | 'visite' | 'forum';
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Salle Informatique B2',
    description:
      'Découverte pratique de la navigation avec Expo Router et création d’interfaces mobiles avec React Native.',
    capacite: 12,
    inscrits: 9,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Labo Réseaux',
    description:
      'Apprendre les commandes de base de Git et le travail collaboratif sur GitHub.',
    capacite: 18,
    inscrits: 18,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    lieu: 'Amphithéâtre Ibn Khaldoun',
    description:
      'Conférence sur les avancées récentes de l’intelligence artificielle et ses applications concrètes.',
    capacite: 60,
    inscrits: 45,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire de Recherche FSA',
    description:
      'Visite guidée des équipements et projets de recherche menés au sein de la faculté.',
    capacite: 15,
    inscrits: 12,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Salle Multimédia',
    description:
      'Atelier sur les bonnes pratiques d’ergonomie, d’accessibilité et de design d’applications mobiles.',
    capacite: 20,
    inscrits: 11,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Hall Principal FSA',
    description:
      'Rencontre entre étudiants et entreprises partenaires pour décrocher des stages PFE et d’observation.',
    capacite: 80,
    inscrits: 70,
  },
];