import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../../data/mockData';

interface RecentUsersProps {
  users: User[];
  delay?: number;
}

const RecentUsers: React.FC<RecentUsersProps> = ({ users, delay = 0 }) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-gray-400';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    
    // Si c'est aujourd'hui, afficher l'heure
    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    }
    
    // Si c'est hier
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Hier';
    }
    
    // Autrement, afficher la date
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 10px 30px -5px rgba(0, 45, 98, 0.15)',
        transition: { duration: 0.2 }
      }}
    >
      <div className="p-6 pb-0">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-800">Utilisateurs récents</h3>
          <motion.button 
            className="text-[#00AEEF] hover:text-[#0097cf] text-sm font-medium flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tout
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </motion.button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-xs border-b border-gray-200">
              <th className="font-medium py-3 px-6 text-left">Utilisateur</th>
              <th className="font-medium py-3 px-6 text-left">Rôle</th>
              <th className="font-medium py-3 px-6 text-left">Statut</th>
              <th className="font-medium py-3 px-6 text-right">Dernière activité</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <motion.tr 
                key={user.id}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: delay + index * 0.1, duration: 0.3 }}
                whileHover={{ backgroundColor: 'rgba(0, 45, 98, 0.02)' }}
              >
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-[#002D62]/10 flex items-center justify-center text-[#002D62] font-medium text-sm mr-3">
                      {user.name.split(' ').map(name => name[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-gray-500 text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-gray-600 text-sm">{user.role}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className={`h-2 w-2 rounded-full ${getStatusColor(user.status)} mr-2`}></div>
                    <span className="text-gray-600 text-sm capitalize">
                      {user.status === 'active' ? 'Actif' : 
                        user.status === 'inactive' ? 'Inactif' : 'En attente'}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6 text-right text-sm text-gray-500">
                  {formatDate(user.lastActive)}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentUsers;
