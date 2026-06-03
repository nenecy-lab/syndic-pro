import { Building, CoOwner, Expense, Budget, Incident, Assembly, Document } from './types';

export const initialBuilding: Building = {
  id: 'bld-01',
  name: 'Le Grand Boulevard',
  address: '42 Rue de l\'Échiquier, 75010 Paris',
  totalLots: 12,
  totalTantiemes: 1000,
  constructionYear: 1912,
};

export const initialCoOwners: CoOwner[] = [
  {
    id: 'co-01',
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@email.fr',
    phone: '06 12 34 56 78',
    totalTantiemes: 180,
    balance: -420, // Negative means they owe money
    lots: [
      { id: 'lot-01', type: 'apartment', number: 'Lot 1 (Apt 1A)', floor: 1, tantiemes: 150 },
      { id: 'lot-02', type: 'cellar', number: 'Lot 5 (Cave 3)', floor: -1, tantiemes: 30 }
    ]
  },
  {
    id: 'co-02',
    firstName: 'Marie',
    lastName: 'Laurent',
    email: 'marie.laurent@email.fr',
    phone: '06 98 76 54 32',
    totalTantiemes: 240,
    balance: 150, // Positive means they have a credit
    lots: [
      { id: 'lot-03', type: 'apartment', number: 'Lot 2 (Apt 2B)', floor: 2, tantiemes: 200 },
      { id: 'lot-04', type: 'parking', number: 'Lot 9 (Parking A)', floor: -1, tantiemes: 40 }
    ]
  },
  {
    id: 'co-03',
    firstName: 'Pierre',
    lastName: 'Moreau',
    email: 'pierre.moreau@email.fr',
    phone: '07 43 21 09 87',
    totalTantiemes: 160,
    balance: -1250, // Significant debt
    lots: [
      { id: 'lot-05', type: 'apartment', number: 'Lot 3 (Apt 3A)', floor: 3, tantiemes: 160 }
    ]
  },
  {
    id: 'co-04',
    firstName: 'Sylvie',
    lastName: 'Dubois',
    email: 'sylvie.dubois@email.fr',
    phone: '06 55 44 33 22',
    totalTantiemes: 250,
    balance: 0,
    lots: [
      { id: 'lot-06', type: 'apartment', number: 'Lot 4 (Penthouse)', floor: 4, tantiemes: 220 },
      { id: 'lot-07', type: 'parking', number: 'Lot 10 (Parking B)', floor: -1, tantiemes: 30 }
    ]
  },
  {
    id: 'co-05',
    firstName: 'Antoine',
    lastName: 'Petit',
    email: 'antoine.petit@email.fr',
    phone: '06 88 99 00 11',
    totalTantiemes: 170,
    balance: 350,
    lots: [
      { id: 'lot-08', type: 'apartment', number: 'Lot 6 (Apt 1B)', floor: 1, tantiemes: 140 },
      { id: 'lot-09', type: 'cellar', number: 'Lot 7 (Cave 4)', floor: -1, tantiemes: 30 }
    ]
  }
];

export const initialExpenses: Expense[] = [
  {
    id: 'exp-01',
    title: 'Abonnement Électricité Communs - EDF',
    category: 'energy',
    amount: 340,
    date: '2026-05-15',
    status: 'paid',
    allocationKey: 'general',
    vendor: 'EDF Pro',
    description: 'Facture d\'électricité pour l\'éclairage des parties communes et de l\'ascenseur.'
  },
  {
    id: 'exp-02',
    title: 'Maintenance trimestrielle de l\'ascenseur',
    category: 'maintenance',
    amount: 450,
    date: '2026-05-01',
    status: 'paid',
    allocationKey: 'elevator',
    vendor: 'Otis Ascenseurs',
    description: 'Contrat d\'entretien préventif obligatoire.'
  },
  {
    id: 'exp-03',
    title: 'Assurance Multirisque Immeuble 2026',
    category: 'insurance',
    amount: 2450,
    date: '2026-01-05',
    status: 'paid',
    allocationKey: 'general',
    vendor: 'AXA Assurances',
    description: 'Prime d\'assurance multirisque copropriété annuelle.'
  },
  {
    id: 'exp-04',
    title: 'Frais postaux et de gestion du syndic',
    category: 'admin',
    amount: 150,
    date: '2026-04-20',
    status: 'paid',
    allocationKey: 'general',
    vendor: 'Syndic Pro Mandat écon.',
    description: 'Envoi des convocations d\'AG et frais de reprographie.'
  },
  {
    id: 'exp-05',
    title: 'Réparation fuite d\'eau colonne générale',
    category: 'maintenance',
    amount: 890,
    date: '2026-05-28',
    status: 'pending',
    allocationKey: 'general',
    vendor: 'Ets Plomberie Parisienne',
    description: 'Dépannage d\'urgence sur fuite identifiée dans le vide sanitaire.'
  },
  {
    id: 'exp-06',
    title: 'Devis Travaux Ravalement de Cour',
    category: 'works',
    amount: 12500,
    date: '2026-06-01',
    status: 'pending',
    allocationKey: 'common_ground',
    vendor: 'Renov-Bat-Paris',
    description: 'Ravalement de façade côté cour intérieure (voté en AG).'
  }
];

export const initialBudget: Budget = {
  year: 2026,
  categories: {
    maintenance: 4000,
    energy: 2500,
    insurance: 2450,
    works: 15000,
    admin: 1200,
    others: 800
  },
  totalBudget: 25950,
  totalCollected: 18450
};

export const initialIncidents: Incident[] = [
  {
    id: 'inc-01',
    title: 'Panne totale de la lumière dans la cage d\'escalier A',
    description: 'Plus aucune ampoule ne s\'allume, même en appuyant sur les minuteries du 1er et 2e étage. Probable problème de disjoncteur ou de minuterie générale.',
    location: 'Cage d\'escalier A',
    category: 'electrical',
    priority: 'high',
    status: 'assigned',
    reportedBy: 'Marie Laurent',
    dateReported: '2026-05-30',
    vendorName: 'ELEC IDF Pro',
    comments: [
      {
        id: 'c-01',
        author: 'Marie Laurent',
        role: 'coproprietaire',
        content: 'J\'ai testé à tous les étages, rien ne s\'allume. C\'est dangereux le soir.',
        date: '2026-05-30'
      },
      {
        id: 'c-02',
        author: 'Syndic Pro',
        role: 'syndic',
        content: 'Incident reçu. L\'entreprise ELEC IDF Pro a été mandatée. Un technicien interviendra le 4 juin au matin.',
        date: '2026-06-01'
      }
    ]
  },
  {
    id: 'inc-02',
    title: 'Bruit anormal et vibrations dans l\'ascenseur',
    description: 'L\'ascenseur vibre fortement lors du passage entre le 2e et le 3e étage, accompagné d\'un grincement métallique sourd.',
    location: 'Cabine d\'ascenseur',
    category: 'elevator',
    priority: 'high',
    status: 'work_in_progress',
    reportedBy: 'Jean Dupont',
    dateReported: '2026-05-25',
    vendorName: 'Otis Ascenseurs',
    comments: [
      {
        id: 'c-03',
        author: 'Jean Dupont',
        role: 'coproprietaire',
        content: 'C\'est inquiétant, j\'ai préféré prendre les escaliers.',
        date: '2026-05-25'
      },
      {
        id: 'c-04',
        author: 'Syndic Pro',
        role: 'syndic',
        content: 'Signalement transmis à OTIS via notre contrat d\'assistance VIP. Un technicien est venu faire un premier diagnostic (câble de guidage desserré).',
        date: '2026-05-27'
      },
      {
        id: 'c-05',
        author: 'Technicien OTIS',
        role: 'prestataire',
        content: 'Pièce de rechange commandée. Installation prévue le 5 juin.',
        date: '2026-05-29'
      }
    ]
  },
  {
    id: 'inc-03',
    title: 'Fuite d\'eau sous-sol - Cave N°3',
    description: 'Une flaque d\'eau importante s\'étend devant les caves, de l\'eau semble perler le long du tuyau d\'évacuation principal de l\'immeuble.',
    location: 'Sous-sol (Caves)',
    category: 'plumbing',
    priority: 'critical',
    status: 'solved',
    reportedBy: 'Jean Dupont',
    dateReported: '2026-05-27',
    vendorName: 'Ets Plomberie Parisienne',
    comments: [
      {
        id: 'c-06',
        author: 'Jean Dupont',
        role: 'coproprietaire',
        content: 'Ça inonde ma cave, mes cartons commencent à être mouillés !',
        date: '2026-05-27'
      },
      {
        id: 'c-07',
        author: 'Syndic Pro',
        role: 'syndic',
        content: 'Plombier en route pour intervention immédiate de sauvegarde.',
        date: '2026-05-27'
      },
      {
        id: 'c-08',
        author: 'Syndic Pro',
        role: 'syndic',
        content: 'Fuite réparée. Le plombier a installé un collier de serrage professionnel en attendant le remplacement de la section de canalisation usée.',
        date: '2026-05-28'
      }
    ]
  },
  {
    id: 'inc-04',
    title: 'Nettoyage des parties communes insatisfaisant',
    description: 'Le passage de la société de ménage cette semaine n\'a pas nettoyé les traces boueuses du hall d\'entrée.',
    location: 'Hall d\'entrée',
    category: 'cleaning',
    priority: 'low',
    status: 'new',
    reportedBy: 'Antoine Petit',
    dateReported: '2026-06-02',
    comments: []
  }
];

export const initialAssemblies: Assembly[] = [
  {
    id: 'ag-2026',
    title: 'Assemblée Générale Annuelle Ordinaire 2026',
    date: '2026-06-25',
    time: '18:30',
    type: 'ordinary',
    status: 'scheduled',
    location: 'Salle Polyvalente du 10e, 14 Rue d\'Hauteville, 75010 Paris',
    quorumNeededPercent: 50,
    resolutions: [
      {
        id: 'r-01',
        number: 1,
        title: 'Approbation des comptes de l\'exercice clos 2025',
        description: 'Approbation des dépenses réelles constatées sur l\'exercice de copropriété pour l\'année 2025 d\'un montant de 24 150 €.',
        article: 'Article 24 (Majorité simple des copropriétaires votants)',
        votesFor: 440,
        votesAgainst: 120,
        votesAbstain: 80,
        status: 'pending'
      },
      {
        id: 'r-02',
        number: 2,
        title: 'Quitus de gestion au Syndic de l\'immeuble',
        description: 'Donner quitus au Syndic pour l\'exécution de sa mission et la gestion administrative et comptable au cours de l\'exercice clos.',
        article: 'Article 24 (Majorité simple)',
        votesFor: 320,
        votesAgainst: 210,
        votesAbstain: 110,
        status: 'pending'
      },
      {
        id: 'r-03',
        number: 3,
        title: 'Installation d\'un système de vidéosurveillance dans les halls et parkings',
        description: 'Pose de 4 caméras de sécurité haute définition reliées à un système d\'enregistrement fermé pour sécuriser les parties communes. Devis : 3 400 €.',
        article: 'Article 25 (Majorité absolue des tantièmes de la copropriété)',
        votesFor: 420,
        votesAgainst: 310,
        votesAbstain: 50,
        status: 'pending'
      },
      {
        id: 'r-04',
        number: 4,
        title: 'Voter les travaux de ravalement de la cour intérieure',
        description: 'Réfection complète des enduits de façade et réparation des fissures de la cour commune. Devis d\'un montant de 12 500 € par Renov-Bat.',
        article: 'Article 25 (Majorité absolue)',
        votesFor: 350,
        votesAgainst: 380,
        votesAbstain: 70,
        status: 'pending'
      }
    ]
  },
  {
    id: 'ag-2025',
    title: 'Assemblée Générale Annuelle Ordinaire 2025',
    date: '2025-06-18',
    time: '19:00',
    type: 'ordinary',
    status: 'completed',
    location: 'Visioconférence (Teams)',
    quorumNeededPercent: 50,
    resolutions: [
      {
        id: 'r-25-01',
        number: 1,
        title: 'Approbation du budget prévisionnel 2026',
        description: 'Voter le budget courant prévisionnel de fonctionnement de la copropriété pour 2026 fixé à 25 950 €.',
        article: 'Article 24',
        votesFor: 780,
        votesAgainst: 120,
        votesAbstain: 100,
        status: 'accepted'
      },
      {
        id: 'r-25-02',
        number: 2,
        title: 'Nomination du nouveau Conseil Syndical',
        description: 'Élection de Mme Marie Laurent, M. Jean Dupont et M. Antoine Petit pour nous représenter au conseil syndical.',
        article: 'Article 21/25',
        votesFor: 850,
        votesAgainst: 50,
        votesAbstain: 100,
        status: 'accepted'
      }
    ]
  }
];

export const initialDocuments: Document[] = [
  {
    id: 'doc-01',
    title: 'Règlement de Copropriété — Le Grand Boulevard',
    category: 'rules',
    uploadDate: '2022-04-12',
    fileSize: '4.2 MB',
    fileType: 'PDF'
  },
  {
    id: 'doc-02',
    title: 'Procès-Verbal de l\'Assemblée Générale Ordinaire 2025',
    category: 'meeting_minutes',
    uploadDate: '2025-06-20',
    fileSize: '1.8 MB',
    fileType: 'PDF'
  },
  {
    id: 'doc-03',
    title: 'Budget Prévisionnel Voté pour l\'Exercice 2026',
    category: 'budget',
    uploadDate: '2025-06-21',
    fileSize: '650 KB',
    fileType: 'PDF'
  },
  {
    id: 'doc-04',
    title: 'Contrat d\'Entretien Otis Ascenseurs (2024-2029)',
    category: 'contracts',
    uploadDate: '2024-03-01',
    fileSize: '2.1 MB',
    fileType: 'PDF'
  },
  {
    id: 'doc-05',
    title: 'Carnet d\'Entretien Obligatoire de la Copropriété',
    category: 'rules',
    uploadDate: '2025-10-15',
    fileSize: '980 KB',
    fileType: 'PDF'
  }
];
