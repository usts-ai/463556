export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  lastActive: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
}

export interface DataEntry {
  id: string;
  title: string;
  category: string;
  language: 'fr' | 'en';
  status: 'published' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
  author: string;
  views: number;
}

export interface Statistic {
  name: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    borderColor?: string[];
    borderWidth?: number;
  }[];
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  time: string;
  read: boolean;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    role: 'Administrateur',
    lastActive: '2025-08-28T09:45:22',
    status: 'active',
    createdAt: '2024-05-12T08:30:00'
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    email: 'thomas.dubois@example.com',
    role: 'Éditeur',
    lastActive: '2025-08-27T17:23:05',
    status: 'active',
    createdAt: '2024-06-03T10:15:00'
  },
  {
    id: '3',
    name: 'Camille Bernard',
    email: 'camille.bernard@example.com',
    role: 'Utilisateur',
    lastActive: '2025-08-25T11:10:45',
    status: 'inactive',
    createdAt: '2024-07-18T14:20:00'
  },
  {
    id: '4',
    name: 'Lucas Petit',
    email: 'lucas.petit@example.com',
    role: 'Gestionnaire',
    lastActive: '2025-08-28T08:05:12',
    status: 'active',
    createdAt: '2024-04-30T09:45:00'
  },
  {
    id: '5',
    name: 'Emma Leroy',
    email: 'emma.leroy@example.com',
    role: 'Modérateur',
    lastActive: '2025-08-26T15:42:33',
    status: 'pending',
    createdAt: '2024-08-10T11:30:00'
  }
];

export const dataEntries: DataEntry[] = [
  {
    id: '101',
    title: 'Guide d\'utilisation de l\'API',
    category: 'Documentation',
    language: 'fr',
    status: 'published',
    createdAt: '2025-07-15T10:30:00',
    updatedAt: '2025-08-20T14:15:00',
    author: 'Sophie Martin',
    views: 342
  },
  {
    id: '102',
    title: 'Configuration du système de filtres',
    category: 'Technique',
    language: 'fr',
    status: 'published',
    createdAt: '2025-07-28T09:45:00',
    updatedAt: '2025-08-15T11:20:00',
    author: 'Thomas Dubois',
    views: 187
  },
  {
    id: '103',
    title: 'Intégration des données utilisateurs',
    category: 'Base de données',
    language: 'fr',
    status: 'draft',
    createdAt: '2025-08-10T15:20:00',
    updatedAt: '2025-08-25T10:05:00',
    author: 'Lucas Petit',
    views: 0
  },
  {
    id: '104',
    title: 'User API Guide',
    category: 'Documentation',
    language: 'en',
    status: 'published',
    createdAt: '2025-07-20T08:30:00',
    updatedAt: '2025-08-18T16:45:00',
    author: 'Sophie Martin',
    views: 254
  },
  {
    id: '105',
    title: 'Politique de confidentialité RGPD',
    category: 'Juridique',
    language: 'fr',
    status: 'archived',
    createdAt: '2025-06-05T11:15:00',
    updatedAt: '2025-07-30T09:10:00',
    author: 'Emma Leroy',
    views: 89
  },
  {
    id: '106',
    title: 'Guide d\'administration du back-office',
    category: 'Formation',
    language: 'fr',
    status: 'draft',
    createdAt: '2025-08-22T14:30:00',
    updatedAt: '2025-08-26T16:20:00',
    author: 'Thomas Dubois',
    views: 0
  }
];

export const statistics: Statistic[] = [
  {
    name: 'Utilisateurs actifs',
    value: 3542,
    change: 8.7,
    trend: 'up'
  },
  {
    name: 'Contenu publié',
    value: 287,
    change: 12.3,
    trend: 'up'
  },
  {
    name: 'Taux de rebond',
    value: 23.5,
    change: -2.1,
    trend: 'down'
  },
  {
    name: 'Temps moyen de session',
    value: 4.2,
    change: 0.3,
    trend: 'up'
  }
];

export const userActivityChart: ChartData = {
  labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
  datasets: [
    {
      label: 'Utilisateurs actifs',
      data: [120, 145, 132, 189, 176, 94, 87],
      backgroundColor: ['rgba(0, 123, 255, 0.2)'],
      borderColor: ['rgba(0, 123, 255, 1)'],
      borderWidth: 2
    }
  ]
};

export const contentLanguageChart: ChartData = {
  labels: ['Français', 'Anglais'],
  datasets: [
    {
      label: 'Répartition linguistique',
      data: [68, 32],
      backgroundColor: [
        'rgba(75, 192, 192, 0.6)',
        'rgba(255, 159, 64, 0.6)'
      ]
    }
  ]
};

export const contentStatusChart: ChartData = {
  labels: ['Publié', 'Brouillon', 'Archivé'],
  datasets: [
    {
      label: 'Statut du contenu',
      data: [187, 65, 35],
      backgroundColor: [
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(255, 99, 132, 0.6)'
      ]
    }
  ]
};

export const notifications: Notification[] = [
  {
    id: '1001',
    type: 'success',
    message: 'Base de données synchronisée avec succès',
    time: '2025-08-28T14:32:05',
    read: false
  },
  {
    id: '1002',
    type: 'warning',
    message: 'Mémoire serveur à 75% de capacité',
    time: '2025-08-28T12:15:33',
    read: false
  },
  {
    id: '1003',
    type: 'info',
    message: 'Mise à jour du système disponible',
    time: '2025-08-28T09:45:12',
    read: true
  },
  {
    id: '1004',
    type: 'error',
    message: 'Échec de la sauvegarde automatique',
    time: '2025-08-27T23:10:45',
    read: true
  },
  {
    id: '1005',
    type: 'success',
    message: '3 nouveaux utilisateurs enregistrés',
    time: '2025-08-27T16:22:18',
    read: true
  }
];
